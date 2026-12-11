"use client"

import { Controller } from "react-hook-form"

import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field"

import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import { useContactForm } from "../_hooks/use-contact-form"
import { Typography } from "@/components/ui/typography"

export default function ContactForm() {
  const { form, onSubmit } = useContactForm()

  return (
    <form
      onSubmit={onSubmit}
      className="border-2 border-foreground bg-accent p-5"
    >
      <Typography variant="h3">
        Get In <span className="text-secondary">Touch</span>
      </Typography>

      <FieldSet className="mt-8">
        <FieldGroup>
          {/* Name */}
          <Controller
            name="name"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Full Name</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  placeholder="John Doe"
                  aria-invalid={fieldState.invalid}
                  className="h-11 rounded-none border-foreground !bg-white px-4"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          {/* Email */}
          <Controller
            name="email"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Email Address</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type="email"
                  placeholder="john@example.com"
                  aria-invalid={fieldState.invalid}
                  className="h-11 rounded-none border-foreground !bg-white px-4"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          {/* Phone */}
          <Controller
            name="phone"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Phone Number</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  type="tel"
                  placeholder="+234 800 000 0000"
                  aria-invalid={fieldState.invalid}
                  className="h-11 rounded-none border-foreground !bg-white px-4"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          {/* Subject */}
          <Controller
            name="subject"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Subject</FieldLabel>
                <Input
                  {...field}
                  id={field.name}
                  placeholder="How can we help?"
                  aria-invalid={fieldState.invalid}
                  className="h-11 rounded-none border-foreground !bg-white px-4"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          {/* Message */}
          <Controller
            name="message"
            control={form.control}
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor={field.name}>Message</FieldLabel>
                <Textarea
                  {...field}
                  id={field.name}
                  placeholder="Write your message here..."
                  rows={6}
                  aria-invalid={fieldState.invalid}
                  className="min-h-32 rounded-none border-foreground !bg-white px-4"
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />
        </FieldGroup>
      </FieldSet>

      <Button
        type="submit"
        className="mt-6"
        disabled={form.formState.isSubmitting}
        variant={"secondary"}
      >
        {form.formState.isSubmitting ? "Sending..." : "Send Message"}
      </Button>
    </form>
  )
}
