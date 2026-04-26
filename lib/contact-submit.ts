import type { ContactFormValues } from "@/lib/contact-schema";

export type SubmitContactErrorCode =
  | "RATE_LIMIT"
  | "FAILED"
  | "NOT_CONFIGURED"
  | "BAD_REQUEST"
  | "SMTP_AUTH_DISABLED";

export class SubmitContactError extends Error {
  readonly code: SubmitContactErrorCode;
  readonly debug?: string;

  constructor(code: SubmitContactErrorCode, debug?: string) {
    super(code);
    this.name = "SubmitContactError";
    this.code = code;
    this.debug = debug;
  }
}

type ApiJson = {
  ok?: boolean;
  code?: string;
  debug?: string;
};

export async function submitContactRequest(
  payload: ContactFormValues
): Promise<void> {
  const res = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  let data: ApiJson = {};
  try {
    data = (await res.json()) as ApiJson;
  } catch {
    /* ignore */
  }

  if (res.status === 429) {
    throw new SubmitContactError("RATE_LIMIT");
  }

  if (res.status === 503 && data.code === "NOT_CONFIGURED") {
    throw new SubmitContactError("NOT_CONFIGURED");
  }

  if (res.status === 400) {
    throw new SubmitContactError("BAD_REQUEST");
  }

  if (!res.ok || !data.ok) {
    if (data.code === "SMTP_AUTH_DISABLED") {
      throw new SubmitContactError("SMTP_AUTH_DISABLED", data.debug);
    }
    throw new SubmitContactError(
      "FAILED",
      typeof data.debug === "string" ? data.debug : undefined
    );
  }
}
