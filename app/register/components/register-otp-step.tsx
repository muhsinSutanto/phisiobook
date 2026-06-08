"use client"

import type { FormEvent } from "react"

import { AuthOtpInput } from "@/components/auth-otp-input"
import { AuthShell } from "@/components/auth-shell"
import { AuthStatusBanner } from "@/components/auth-status-banner"
import { Button } from "@/components/ui/button"
import { formatOtpCountdown } from "@/lib/auth"

import type { BannerState } from "../types/form"

type RegisterOtpStepProps = {
  banner: BannerState
  isSubmitting?: boolean
  maskedEmail: string
  otpCode: string
  secondsLeft: number
  onChangeOtp: (value: string) => void
  onResendOtp: () => void
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
}

export function RegisterOtpStep({
  banner,
  isSubmitting = false,
  maskedEmail,
  otpCode,
  secondsLeft,
  onChangeOtp,
  onResendOtp,
  onSubmit,
}: RegisterOtpStepProps) {
  return (
    <AuthShell
      title="Masukan Kode OTP"
      description={`4 Digit OTP sudah dikirimkan ke ${maskedEmail}.`}
      backHref="/register"
    >
      {banner && <AuthStatusBanner type={banner.type} message={banner.message} />}

      <form onSubmit={onSubmit} className="space-y-6">
        <div className="space-y-3">
          <p className="text-sm font-semibold">Kode OTP</p>
          <AuthOtpInput value={otpCode} onChange={onChangeOtp} invalid={banner?.type === "error"} />
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="h-12 w-full rounded-full bg-gradient-to-r from-primary to-accent text-base font-semibold shadow-lg shadow-primary/20 hover:opacity-95"
        >
          {isSubmitting ? "Memverifikasi..." : "Verifikasi"}
        </Button>
      </form>

      <div className="mt-5 text-center text-xs text-muted-foreground">
        {secondsLeft > 0 ? (
          <span>Resend OTP ({formatOtpCountdown(secondsLeft)})</span>
        ) : (
          <button
            type="button"
            onClick={onResendOtp}
            disabled={isSubmitting}
            className="font-semibold text-primary transition-colors hover:text-primary/80 disabled:opacity-50"
          >
            Resend OTP
          </button>
        )}
      </div>
    </AuthShell>
  )
}
