"use client"

import type { FormEvent } from "react"
import Link from "next/link"
import { Eye, EyeOff } from "lucide-react"

import { AuthShell } from "@/components/auth-shell"
import { AuthStatusBanner } from "@/components/auth-status-banner"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

import type { BannerState, FormErrors, RegisterForm } from "../types/form"

type RegisterFormProps = {
  banner: BannerState
  errors: FormErrors
  form: RegisterForm
  isSubmitting?: boolean
  onSubmit: (event: FormEvent<HTMLFormElement>) => void
  onUpdateField: (field: keyof RegisterForm, value: string) => void
  showPassword: boolean
  showConfirmPassword: boolean
  onTogglePassword: () => void
  onToggleConfirmPassword: () => void
}

export function RegisterFormStep({
  banner,
  errors,
  form,
  isSubmitting = false,
  onSubmit,
  onUpdateField,
  showPassword,
  showConfirmPassword,
  onTogglePassword,
  onToggleConfirmPassword,
}: RegisterFormProps) {
  return (
    <AuthShell
      title="Daftar!"
      description="Selamat bergabung, temukan Physioterapis terdekatmu."
      backHref="/login"
      footerNote={
        <>
          Sudah punya akun?{" "}
          <Link href="/login" className="font-semibold text-primary transition-colors hover:text-primary/80">
            Masuk
          </Link>
        </>
      }
    >
      {banner && <AuthStatusBanner type={banner.type} message={banner.message} />}

      <form onSubmit={onSubmit} className="space-y-4">
        <div className="space-y-2">
          <label htmlFor="fullName" className="text-sm font-semibold">
            Nama Lengkap
          </label>
          <Input
            id="fullName"
            placeholder="Masukan Nama Lengkap"
            value={form.fullName}
            onChange={(event) => onUpdateField("fullName", event.target.value)}
            aria-invalid={Boolean(errors.fullName)}
            disabled={isSubmitting}
            className="h-12 rounded-2xl border-border/70 bg-secondary/35 px-4 shadow-none"
          />
          {errors.fullName && <p className="text-xs font-medium text-destructive">{errors.fullName}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-semibold">
            Email
          </label>
          <Input
            id="email"
            type="email"
            placeholder="Contoh@gmail.com"
            value={form.email}
            onChange={(event) => onUpdateField("email", event.target.value)}
            aria-invalid={Boolean(errors.email)}
            disabled={isSubmitting}
            className="h-12 rounded-2xl border-border/70 bg-secondary/35 px-4 shadow-none"
          />
          {errors.email && <p className="text-xs font-medium text-destructive">{errors.email}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="phone" className="text-sm font-semibold">
            No Handphone
          </label>
          <Input
            id="phone"
            type="tel"
            placeholder="08xxxxxxxxxx"
            value={form.phone}
            onChange={(event) => onUpdateField("phone", event.target.value)}
            aria-invalid={Boolean(errors.phone)}
            disabled={isSubmitting}
            className="h-12 rounded-2xl border-border/70 bg-secondary/35 px-4 shadow-none"
          />
          {errors.phone && <p className="text-xs font-medium text-destructive">{errors.phone}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="password" className="text-sm font-semibold">
            Kata Sandi
          </label>
          <div className="relative">
            <Input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="Masukan Kata Sandi"
              value={form.password}
              onChange={(event) => onUpdateField("password", event.target.value)}
              aria-invalid={Boolean(errors.password)}
              disabled={isSubmitting}
              className="h-12 rounded-2xl border-border/70 bg-secondary/35 px-4 pr-12 shadow-none"
            />
            <button
              type="button"
              onClick={onTogglePassword}
              disabled={isSubmitting}
              className="absolute inset-y-0 right-4 flex items-center text-muted-foreground transition-colors hover:text-foreground"
              aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
            >
              {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.password && <p className="text-xs font-medium text-destructive">{errors.password}</p>}
        </div>

        <div className="space-y-2">
          <label htmlFor="confirmPassword" className="text-sm font-semibold">
            Konfirmasi Kata Sandi
          </label>
          <div className="relative">
            <Input
              id="confirmPassword"
              type={showConfirmPassword ? "text" : "password"}
              placeholder="Masukan Konfirmasi Kata Sandi"
              value={form.confirmPassword}
              onChange={(event) => onUpdateField("confirmPassword", event.target.value)}
              aria-invalid={Boolean(errors.confirmPassword)}
              disabled={isSubmitting}
              className="h-12 rounded-2xl border-border/70 bg-secondary/35 px-4 pr-12 shadow-none"
            />
            <button
              type="button"
              onClick={onToggleConfirmPassword}
              disabled={isSubmitting}
              className="absolute inset-y-0 right-4 flex items-center text-muted-foreground transition-colors hover:text-foreground"
              aria-label={showConfirmPassword ? "Sembunyikan konfirmasi kata sandi" : "Tampilkan konfirmasi kata sandi"}
            >
              {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
            </button>
          </div>
          {errors.confirmPassword && <p className="text-xs font-medium text-destructive">{errors.confirmPassword}</p>}
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 h-12 w-full rounded-full bg-gradient-to-r from-primary to-accent text-base font-semibold shadow-lg shadow-primary/20 hover:opacity-95"
        >
          {isSubmitting ? "Mendaftarkan..." : "Daftar"}
        </Button>
      </form>
    </AuthShell>
  )
}
