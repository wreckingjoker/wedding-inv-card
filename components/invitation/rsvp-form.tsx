"use client"

import { useState } from "react"
import { Controller, useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { toast } from "sonner"

import type { RsvpSubmission } from "@/hooks/use-rsvp"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { cn } from "@/lib/utils"

const rsvpSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Please share your name")
      .max(80, "That name is a little long"),
    attending: z.enum(["yes", "no"]),
    guests: z.coerce
      .number()
      .int("Whole numbers only")
      .min(0)
      .max(6, "For larger parties, please reach out directly"),
    message: z
      .string()
      .trim()
      .max(280, "Keep it under 280 characters")
      .optional()
      .or(z.literal("")),
  })
  .superRefine((data, ctx) => {
    if (data.attending === "yes" && data.guests < 1) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        message: "Include yourself in the headcount",
        path: ["guests"],
      })
    }
  })

type RsvpFormInput = z.input<typeof rsvpSchema>
type RsvpFormOutput = z.output<typeof rsvpSchema>

export function RsvpForm({
  onSubmitRsvp,
}: {
  onSubmitRsvp: (submission: RsvpSubmission) => void
}) {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const {
    control,
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<RsvpFormInput, unknown, RsvpFormOutput>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: { name: "", attending: "yes", guests: 1, message: "" },
  })

  const attending = watch("attending")

  const onSubmit = handleSubmit((values) => {
    setIsSubmitting(true)
    onSubmitRsvp({
      name: values.name,
      attending: values.attending,
      guests: values.attending === "yes" ? values.guests : 0,
      message: values.message || undefined,
    })
    toast.success(
      values.attending === "yes"
        ? "You're on the list — we can't wait to celebrate with you!"
        : "Thank you for letting us know — you'll be missed."
    )
    reset({ name: "", attending: "yes", guests: 1, message: "" })
    setIsSubmitting(false)
  })

  return (
    <form onSubmit={onSubmit} className="space-y-5">
      <div className="space-y-1.5">
        <Label htmlFor="rsvp-name">Full name</Label>
        <Input
          id="rsvp-name"
          placeholder="Jordan Alvarez"
          aria-invalid={!!errors.name}
          {...register("name")}
        />
        {errors.name && (
          <p className="text-xs text-destructive">{errors.name.message}</p>
        )}
      </div>

      <div className="space-y-1.5">
        <Label>Will you be joining us?</Label>
        <Controller
          control={control}
          name="attending"
          render={({ field }) => (
            <RadioGroup
              value={field.value}
              onValueChange={field.onChange}
              className="grid grid-cols-2 gap-3"
            >
              {(
                [
                  { value: "yes", label: "Joyfully accept" },
                  { value: "no", label: "Regretfully decline" },
                ] as const
              ).map((option) => (
                <label
                  key={option.value}
                  className={cn(
                    "flex cursor-pointer items-center gap-2.5 rounded-lg border border-input px-3 py-2.5 text-sm transition-colors",
                    field.value === option.value
                      ? "border-primary/50 bg-primary/5 text-foreground"
                      : "text-muted-foreground hover:bg-muted"
                  )}
                >
                  <RadioGroupItem value={option.value} />
                  {option.label}
                </label>
              ))}
            </RadioGroup>
          )}
        />
      </div>

      {attending === "yes" && (
        <div className="space-y-1.5">
          <Label htmlFor="rsvp-guests">Number of guests (including you)</Label>
          <Input
            id="rsvp-guests"
            type="number"
            min={1}
            max={6}
            aria-invalid={!!errors.guests}
            {...register("guests")}
          />
          {errors.guests && (
            <p className="text-xs text-destructive">{errors.guests.message}</p>
          )}
        </div>
      )}

      <div className="space-y-1.5">
        <Label htmlFor="rsvp-message">A note for the couple (optional)</Label>
        <Textarea
          id="rsvp-message"
          placeholder="Wishing you both a lifetime of joy..."
          rows={3}
          {...register("message")}
        />
        {errors.message && (
          <p className="text-xs text-destructive">{errors.message.message}</p>
        )}
      </div>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        Send RSVP
      </Button>
    </form>
  )
}
