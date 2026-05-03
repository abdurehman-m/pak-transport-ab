import { z } from "zod";

export type ContactValidationCopy = {
  nameRequired: string;
  emailRequired: string;
  emailInvalid: string;
  inquiryRequired: string;
  messageRequired: string;
  messageMin: string;
};

export function createContactFormSchema(t: ContactValidationCopy) {
  return z.object({
    name: z.string().trim().min(1, t.nameRequired),
    email: z
      .string()
      .trim()
      .min(1, t.emailRequired)
      .email(t.emailInvalid),
    company: z.string().trim().optional(),
    inquiry: z.string().trim().min(1, t.inquiryRequired).max(120),
    message: z
      .string()
      .trim()
      .min(1, t.messageRequired)
      .min(10, t.messageMin),
    fax_number: z.string().optional(),
    pickupLocation: z.string().trim().optional(),
    deliveryLocation: z.string().trim().optional(),
    pickupDate: z.string().trim().optional(),
    deliveryDate: z.string().trim().optional(),
  });
}

export type ContactFormValues = z.infer<
  ReturnType<typeof createContactFormSchema>
>;

/** Server-side validation (messages not exposed to client). */
export const contactApiBodySchema = z.object({
  name: z.string().trim().min(1),
  email: z.string().trim().email(),
  company: z.string().trim().optional(),
  inquiry: z.string().trim().min(1).max(120),
  message: z.string().trim().min(10),
  fax_number: z.string().optional(),
  pickupLocation: z.string().trim().optional(),
  deliveryLocation: z.string().trim().optional(),
  pickupDate: z.string().trim().optional(),
  deliveryDate: z.string().trim().optional(),
});

export type ContactApiBody = z.infer<typeof contactApiBodySchema>;
