"use client"

import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp"

type AuthOtpInputProps = {
  value: string
  onChange: (value: string) => void
  invalid?: boolean
}

export function AuthOtpInput({ value, onChange, invalid = false }: AuthOtpInputProps) {
  return (
    <InputOTP
      maxLength={4}
      value={value}
      onChange={onChange}
      pattern="^[0-9]+$"
      inputMode="numeric"
      containerClassName="w-full justify-between"
      className="w-full"
      aria-invalid={invalid}
    >
      <InputOTPGroup className="w-full justify-between gap-3">
        {[0, 1, 2, 3].map((index) => (
          <InputOTPSlot
            key={index}
            index={index}
            className="h-16 w-16 rounded-2xl border border-border/70 bg-secondary/35 text-lg font-semibold shadow-none first:rounded-2xl first:border last:rounded-2xl"
          />
        ))}
      </InputOTPGroup>
    </InputOTP>
  )
}
