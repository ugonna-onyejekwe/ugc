import { z } from "zod"

export const contactFormSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters"),

  email: z.string().trim().email("Please enter a valid email address"),

  phone: z
    .string()
    .trim()
    .min(7, "Please enter a valid phone number")
    .max(20, "Phone number is too long")
    .regex(/^\+?[\d\s().-]+$/, "Please enter a valid phone number"),

  subject: z.string().trim().min(3, "Subject must be at least 3 characters"),

  message: z.string().trim().min(10, "Message must be at least 10 characters"),
})

export type ContactFormValues = z.infer<typeof contactFormSchema>
