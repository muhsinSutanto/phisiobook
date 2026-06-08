"use client"

import type { AxiosError } from "axios"
import { useState, type FormEvent } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Eye, EyeOff } from "lucide-react"

import { AuthShell } from "@/components/auth-shell"
import { AuthStatusBanner } from "@/components/auth-status-banner"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { LOCALSTORAGE_KEY } from "@/config/constant/localstorage"
import type { ApiError } from "@/config/axios"
import { setData } from "@/hooks/useLocalStorage"
import { isValidEmail } from "@/lib/auth"

import { useAuth } from "./hooks/useAuth"

type FieldErrors = {
  email?: string
  password?: string
}

type FormStatus =
  | {
      type: "success" | "error"
      message: string
    }
  | null

export default function LoginPage() {
  const router = useRouter()
  const { login, loginMutation } = useAuth()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [rememberMe, setRememberMe] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [status, setStatus] = useState<FormStatus>(null)
  const [errors, setErrors] = useState<FieldErrors>({})

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: FieldErrors = {}

    if (!email.trim()) {
      nextErrors.email = "Email wajib diisi."
    } else if (!isValidEmail(email)) {
      nextErrors.email = "Masukkan email yang valid."
    }

    if (!password.trim()) {
      nextErrors.password = "Kata sandi wajib diisi."
    } else if (password.trim().length < 6) {
      nextErrors.password = "Kata sandi minimal 6 karakter."
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setStatus({
        type: "error",
        message: "Periksa kembali email dan kata sandi Anda.",
      })
      return
    }

    try {
      const response = await login({
        email: email.trim(),
        password: password.trim(),
        timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Jakarta",
      })

      setData(LOCALSTORAGE_KEY.TOKEN, response.token)
      setData(LOCALSTORAGE_KEY.USER, {
        email: response.email,
        code: response.code,
        isVerified: response.isVerified,
      })

      setStatus({
        type: "success",
        message: rememberMe ? "Anda berhasil masuk dan perangkat akan diingat." : "Anda berhasil masuk!",
      })

      router.push("/")
    } catch (error) {
      const apiError = error as AxiosError<ApiError>
      const message = apiError.response?.data?.message

      setStatus({
        type: "error",
        message:
          typeof message === "string" && message.trim()
            ? message
            : "Login gagal. Periksa kembali email dan kata sandi Anda.",
      })
    }
  }

  return (
    <AuthShell
      title="Masuk!"
      description="Silakan masuk menggunakan akunmu untuk melanjutkan booking dan chat terapi."
      backHref="/"
      footerNote="PhysioBook membantu pasien terhubung dengan fisioterapis profesional secara cepat dan nyaman."
    >
      {status && <AuthStatusBanner type={status.type} message={status.message} />}

      <form onSubmit={handleSubmit} className="space-y-5">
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
            aria-invalid={Boolean(errors.email)}
            className="h-12 rounded-2xl border-border/70 bg-secondary/35 px-4 shadow-none"
          />
          {errors.email && <p className="text-xs font-medium text-destructive">{errors.email}</p>}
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
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              aria-invalid={Boolean(errors.password)}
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
          {errors.password && <p className="text-xs font-medium text-destructive">{errors.password}</p>}
        </div>

        <div className="flex items-center justify-between gap-3 text-xs">
          <label className="flex items-center gap-2 font-medium text-muted-foreground">
            <Checkbox checked={rememberMe} onCheckedChange={(checked) => setRememberMe(checked === true)} />
            <span>Ingat saya</span>
          </label>
          <Link href="/forgot-password" className="font-semibold text-primary transition-colors hover:text-primary/80">
            Lupa kata sandi?
          </Link>
        </div>

        <Button
          type="submit"
          disabled={loginMutation.isPending}
          className="h-12 w-full rounded-full bg-gradient-to-r from-primary to-accent text-base font-semibold shadow-lg shadow-primary/20 hover:opacity-95"
        >
          {loginMutation.isPending ? "Memproses..." : "Masuk"}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-muted-foreground">
        Tidak punya akun?{" "}
        <Link href="/register" className="font-semibold text-primary transition-colors hover:text-primary/80">
          Daftar Sekarang
        </Link>
      </p>
    </AuthShell>
  )
}
