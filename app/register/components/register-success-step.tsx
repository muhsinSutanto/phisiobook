"use client"

import Link from "next/link"

import { AuthShell } from "@/components/auth-shell"
import { AuthStatusBanner } from "@/components/auth-status-banner"
import { Button } from "@/components/ui/button"

import type { BannerState } from "../types/form"

type RegisterSuccessStepProps = {
  banner: BannerState
  email: string
  fullName: string
  onLoginClick?: () => void
}

export function RegisterSuccessStep({ banner, email, fullName, onLoginClick }: RegisterSuccessStepProps) {
  return (
    <AuthShell
      title="Daftar Berhasil!"
      description="Selamat bergabung, sekarang Anda bisa mulai booking dan chat bersama fisioterapis pilihan."
      backHref="/login"
    >
      {banner && <AuthStatusBanner type={banner.type} message={banner.message} />}

      <div className="space-y-4">
        <div className="rounded-2xl bg-secondary/40 p-4 text-sm text-muted-foreground">
          Akun untuk <span className="font-semibold text-foreground">{fullName}</span> sudah aktif dengan email{" "}
          <span className="font-semibold text-foreground">{email}</span>.
        </div>

        <Button
          className="h-12 w-full rounded-full bg-gradient-to-r from-primary to-accent text-base font-semibold shadow-lg shadow-primary/20 hover:opacity-95"
          asChild
        >
          <Link href="/login" onClick={onLoginClick}>
            Masuk Sekarang
          </Link>
        </Button>
      </div>
    </AuthShell>
  )
}
