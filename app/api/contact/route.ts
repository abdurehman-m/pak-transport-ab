import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import {
  contactApiBodySchema,
  type ContactApiBody,
} from "@/lib/contact-schema";
import { isContactRateLimited } from "@/lib/contact-rate-limit";

export const runtime = "nodejs";

function getClientIp(req: Request): string {
  const forwarded = req.headers.get("x-forwarded-for");
  if (forwarded) {
    const first = forwarded.split(",")[0]?.trim();
    if (first) return first;
  }
  return (
    req.headers.get("x-real-ip") ??
    req.headers.get("cf-connecting-ip") ??
    "unknown"
  );
}

function json(body: unknown, init?: number) {
  return NextResponse.json(body, { status: init ?? 200 });
}

function trimEnv(v: string | undefined): string {
  return typeof v === "string" ? v.trim() : "";
}

function buildEmailText(data: ContactApiBody, submittedAt: string) {
  return [
    `Full Name: ${data.name}`,
    `Email: ${data.email}`,
    `Company: ${data.company?.trim() || "(none)"}`,
    `Subject: ${data.inquiry}`,
    `Details:`,
    data.message,
    "",
    `Shipment Details:`,
    `Pickup Location: ${data.pickupLocation?.trim() || "(not provided)"}`,
    `Delivery Location: ${data.deliveryLocation?.trim() || "(not provided)"}`,
    `Pickup Date: ${data.pickupDate?.trim() || "(not provided)"}`,
    `Delivery Date (Est.): ${data.deliveryDate?.trim() || "(not provided)"}`,
    "",
    `Submitted Time: ${submittedAt}`,
  ].join("\n");
}

export async function POST(req: Request) {
  let raw: unknown;
  try {
    raw = await req.json();
  } catch {
    return json({ ok: false, error: "Invalid JSON" }, 400);
  }

  if (!raw || typeof raw !== "object") {
    return json({ ok: false, error: "Invalid body" }, 400);
  }

  const body = raw as Record<string, unknown>;

  const fax = typeof body.fax_number === "string" ? body.fax_number : "";
  if (fax.trim().length > 0) {
    return json({ ok: true });
  }

  const ip = getClientIp(req);
  if (isContactRateLimited(ip)) {
    return json({ ok: false, error: "Too many requests" }, 429);
  }

  const parsed = contactApiBodySchema.safeParse(body);
  if (!parsed.success) {
    return json({ ok: false, error: "Invalid input" }, 400);
  }

  const data = parsed.data;

  const host = trimEnv(process.env.SMTP_HOST);
  const portRaw = trimEnv(process.env.SMTP_PORT);
  const user = trimEnv(process.env.SMTP_USER);
  const pass = trimEnv(process.env.SMTP_PASS);
  const to = trimEnv(process.env.CONTACT_RECEIVER_EMAIL);
  const from = trimEnv(process.env.SMTP_FROM) || user;

  if (!host || !portRaw || !user || !pass || !to) {
    console.error(
      "[contact] Missing env: check SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, CONTACT_RECEIVER_EMAIL in .env.local then restart `npm run dev`."
    );
    return json({ ok: false, code: "NOT_CONFIGURED" }, 503);
  }

  const port = Number(portRaw);
  if (!Number.isFinite(port) || port <= 0) {
    return json({ ok: false, code: "BAD_SMTP_PORT" }, 503);
  }

  const submittedAt = new Date().toISOString();
  const text = buildEmailText(data, submittedAt);

  const transporter = nodemailer.createTransport({
    host,
    port,
    secure: port === 465,
    auth: { user, pass },
    requireTLS: port === 587,
    tls: { minVersion: "TLSv1.2" },
    connectionTimeout: 20_000,
    greetingTimeout: 20_000,
  });

  try {
    await transporter.sendMail({
      from,
      to,
      subject: "New Inquiry - PAK Transport",
      text,
      replyTo: data.email,
    });
  } catch (err) {
    const msg = err instanceof Error ? err.message : String(err);
    console.error("[contact] sendMail failed:", msg);
    const debug =
      process.env.NODE_ENV === "development" ? msg : undefined;
    const authDisabled =
      /SmtpClientAuthentication is disabled|smtp_auth_disabled|5\.7\.139/i.test(
        msg
      );
    return json(
      {
        ok: false,
        code: authDisabled ? "SMTP_AUTH_DISABLED" : "SMTP_FAILED",
        debug,
      },
      502
    );
  }

  return json({ ok: true });
}
