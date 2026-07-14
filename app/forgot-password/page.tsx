"use client"

import { useMemo, useState, type FormEvent } from "react"
import Link from "next/link"
import { Eye, EyeOff } from "lucide-react"

import { AuthOtpInput } from "@/components/auth-otp-input"
import { AuthShell } from "@/components/auth-shell"
import { AuthStatusBanner } from "@/components/auth-status-banner"
import { useOtpCountdown } from "@/hooks/use-otp-countdown"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DEMO_OTP_CODE, formatOtpCountdown, isValidEmail } from "@/lib/auth"

type ResetStep = "email" | "otp" | "password" | "success"

type PasswordErrors = {
  password?: string
  confirmPassword?: string
}

type BannerState =
  | {
      type: "success" | "error"
      message: string
    }
  | null

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<ResetStep>("email")
  const [email, setEmail] = useState("")
  const [emailError, setEmailError] = useState<string | null>(null)
  const [otpCode, setOtpCode] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [passwordErrors, setPasswordErrors] = useState<PasswordErrors>({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)
  const [banner, setBanner] = useState<BannerState>(null)
  const { secondsLeft, reset } = useOtpCountdown()

  const maskedEmail = useMemo(() => email || "akun Anda", [email])

  const handleEmailSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (!email.trim()) {
      setEmailError("Email wajib diisi.")
      setBanner({
        type: "error",
        message: "Masukkan email yang terdaftar untuk memperoleh kode OTP.",
      })
      return
    }

    if (!isValidEmail(email)) {
      setEmailError("Masukkan email yang valid.")
      setBanner({
        type: "error",
        message: "Email belum valid. Coba periksa kembali alamat email Anda.",
      })
      return
    }

    setEmailError(null)
    setBanner({
      type: "success",
      message: "Kode OTP berhasil dikirim ke email Anda.",
    })
    setOtpCode("")
    reset()
    setStep("otp")
  }

  const handleOtpSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (otpCode.length < 4) {
      setBanner({
        type: "error",
        message: "Masukkan 4 digit kode OTP terlebih dahulu.",
      })
      return
    }

    if (otpCode !== DEMO_OTP_CODE) {
      setBanner({
        type: "error",
        message: "OTP salah. Cek kembali kode OTP yang Anda masukkan.",
      })
      return
    }

    setBanner({
      type: "success",
      message: "Verifikasi berhasil. Sekarang buat kata sandi baru Anda.",
    })
    setStep("password")
  }

  const handlePasswordSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: PasswordErrors = {}

    if (!password.trim()) {
      nextErrors.password = "Kata sandi wajib diisi."
    } else if (password.length < 6) {
      nextErrors.password = "Kata sandi minimal 6 karakter."
    }

    if (!confirmPassword.trim()) {
      nextErrors.confirmPassword = "Konfirmasi kata sandi wajib diisi."
    } else if (confirmPassword !== password) {
      nextErrors.confirmPassword = "Konfirmasi kata sandi belum cocok."
    }

    setPasswordErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setBanner({
        type: "error",
        message: "Periksa kembali kata sandi baru Anda.",
      })
      return
    }

    setBanner({
      type: "success",
      message: "Kata sandi baru berhasil dibuat. Silakan masuk kembali dengan kata sandi yang sudah diperbarui.",
    })
    setStep("success")
  }

  const handleResendOtp = () => {
    setBanner({
      type: "success",
      message: "Kode OTP baru sudah kami kirim ulang ke email Anda.",
    })
    setOtpCode("")
    reset()
  }

  if (step === "otp") {
    return (
      <AuthShell
        title="Masukan Kode OTP"
        description={`4 Digit OTP sudah dikirimkan ke ${maskedEmail}.`}
        backHref="/forgot-password"
        footerNote="Gunakan kode demo 2222 untuk melanjutkan prototipe ini."
      >
        {banner && <AuthStatusBanner type={banner.type} message={banner.message} />}

        <form onSubmit={handleOtpSubmit} className="space-y-6">
          <div className="space-y-3">
            <p className="text-sm font-semibold">Kode OTP</p>
            <AuthOtpInput value={otpCode} onChange={setOtpCode} invalid={banner?.type === "error"} />
          </div>

          <Button
            type="submit"
            className="h-12 w-full rounded-full bg-gradient-to-r from-primary to-accent text-base font-semibold shadow-lg shadow-primary/20 hover:opacity-95"
          >
            Verifikasi
          </Button>
        </form>

        <div className="mt-5 text-center text-xs text-muted-foreground">
          {secondsLeft > 0 ? (
            <span>Resend OTP ({formatOtpCountdown(secondsLeft)})</span>
          ) : (
            <button type="button" onClick={handleResendOtp} className="font-semibold text-primary transition-colors hover:text-primary/80">
              Resend OTP
            </button>
          )}
        </div>
      </AuthShell>
    )
  }

  if (step === "password") {
    return (
      <AuthShell title="Buat Kata Sandi Baru!" description="Buat kata sandi terbaru, lalu kembali bergabung bersama PhysioBook." backHref="/forgot-password">
        {banner && <AuthStatusBanner type={banner.type} message={banner.message} />}

        <form onSubmit={handlePasswordSubmit} className="space-y-5">
          <div className="space-y-2">
            <label htmlFor="password" className="text-sm font-semibold">
              Kata Sandi
            </label>
            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                placeholder="Masukan Kata Sandi"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                aria-invalid={Boolean(passwordErrors.password)}
                className="h-12 rounded-2xl border-border/70 bg-secondary/35 px-4 pr-12 shadow-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword((currentValue) => !currentValue)}
                className="absolute inset-y-0 right-4 flex items-center text-muted-foreground transition-colors hover:text-foreground"
                aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
              >
                {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {passwordErrors.password && <p className="text-xs font-medium text-destructive">{passwordErrors.password}</p>}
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
                value={confirmPassword}
                onChange={(event) => setConfirmPassword(event.target.value)}
                aria-invalid={Boolean(passwordErrors.confirmPassword)}
                className="h-12 rounded-2xl border-border/70 bg-secondary/35 px-4 pr-12 shadow-none"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((currentValue) => !currentValue)}
                className="absolute inset-y-0 right-4 flex items-center text-muted-foreground transition-colors hover:text-foreground"
                aria-label={showConfirmPassword ? "Sembunyikan konfirmasi kata sandi" : "Tampilkan konfirmasi kata sandi"}
              >
                {showConfirmPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
              </button>
            </div>
            {passwordErrors.confirmPassword && <p className="text-xs font-medium text-destructive">{passwordErrors.confirmPassword}</p>}
          </div>

          <Button
            type="submit"
            className="h-12 w-full rounded-full bg-gradient-to-r from-primary to-accent text-base font-semibold shadow-lg shadow-primary/20 hover:opacity-95"
          >
            Buat Kata Sandi
          </Button>
        </form>
      </AuthShell>
    )
  }

  if (step === "success") {
    return (
      <AuthShell title="Kata Sandi Berhasil Diperbarui!" description="Akun Anda siap digunakan kembali dengan kata sandi baru." backHref="/login">
        {banner && <AuthStatusBanner type={banner.type} message={banner.message} />}

        <Button
          className="h-12 w-full rounded-full bg-gradient-to-r from-primary to-accent text-base font-semibold shadow-lg shadow-primary/20 hover:opacity-95"
          asChild
        >
          <Link href="/login">Kembali ke Login</Link>
        </Button>
      </AuthShell>
    )
  }

  return (
    <AuthShell
      title="Lupa Kata Sandi?"
      description="Masukan Email yang terdaftar, untuk memperoleh Kode OTP."
      backHref="/login"
      footerNote={
        <>
          Sudah ingat kata sandi?{" "}
          <Link href="/login" className="font-semibold text-primary transition-colors hover:text-primary/80">
            Masuk
          </Link>
        </>
      }
    >
      {banner && <AuthStatusBanner type={banner.type} message={banner.message} />}

      <form onSubmit={handleEmailSubmit} className="space-y-5">
        <div className="space-y-2">
          <label htmlFor="email" className="text-sm font-semibold">
            Email
          </label>
          <Input
            id="email"
            type="email"
            placeholder="Contoh@gmail.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            aria-invalid={Boolean(emailError)}
            className="h-12 rounded-2xl border-border/70 bg-secondary/35 px-4 shadow-none"
          />
          {emailError && <p className="text-xs font-medium text-destructive">{emailError}</p>}
        </div>

        <Button
          type="submit"
          className="h-12 w-full rounded-full bg-gradient-to-r from-primary to-accent text-base font-semibold shadow-lg shadow-primary/20 hover:opacity-95"
        >
          Dapatkan OTP
        </Button>
      </form>
    </AuthShell>
  )
}
