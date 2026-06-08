"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"

import { RegisterFormStep } from "./components/register-form"
import { createHandleRegisterSubmit } from "./hooks/register-handlers"
import { useAuth } from "./hooks/useAuth"
import { getRegisterDraft, saveRegisterDraft } from "./hooks/register-storage"
import { BannerState, FormErrors, RegisterForm } from "./types/form"

const initialForm: RegisterForm = {
  fullName: "",
  email: "",
  phone: "",
  password: "",
  confirmPassword: "",
}

export default function RegisterPage() {
  const router = useRouter()
  const { register, registerMutation } = useAuth()
  const [form, setForm] = useState<RegisterForm>(() => getRegisterDraft() ?? initialForm)
  const [errors, setErrors] = useState<FormErrors>({})
  const [banner, setBanner] = useState<BannerState>(null)
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const updateField = (field: keyof RegisterForm, value: string) => {
    setForm((currentValue) => {
      const nextValue = { ...currentValue, [field]: value }
      saveRegisterDraft(nextValue)
      return nextValue
    })
  }

  const handleRegisterSubmit = createHandleRegisterSubmit({
    form,
    navigateToVerifyOtp: () => router.push("/register/verify-otp"),
    saveDraft: saveRegisterDraft,
    submitRegister: register,
    setBanner,
    setErrors,
  })

  return (
    <RegisterFormStep
      banner={banner}
      errors={errors}
      form={form}
      isSubmitting={registerMutation.isPending}
      onSubmit={handleRegisterSubmit}
      onUpdateField={updateField}
      showPassword={showPassword}
      showConfirmPassword={showConfirmPassword}
      onTogglePassword={() => setShowPassword((currentValue) => !currentValue)}
      onToggleConfirmPassword={() => setShowConfirmPassword((currentValue) => !currentValue)}
    />
  )
}
