"use client"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import {
  contactFormSchema,
  ContactFormValues,
} from "../_libs/contact-us-shcema"
import { toast } from "sonner"

export const useContactForm = () => {
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),

    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  })

  const onSubmit = form.handleSubmit(async (values) => {
    try {
      // TODO: Connect your contact API endpoint here.
      toast.success("Message sent successfully!")

      form.reset()

      console.log("Contact form values:", values)
    } catch (error) {
      toast.error("There was an Error Sending ur message")
      console.error("Failed to submit contact form:", error)
    }
  })

  return {
    form,
    onSubmit,
  }
}
