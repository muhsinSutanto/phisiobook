"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"

import { RegisterSuccessStep } from "../components/register-success-step"
import { clearRegisterFlowStorage, getRegisterSuccessData } from "../hooks/register-storage"
import { BannerState } from "../types/form"

export default function RegisterSuccessPage() {
  const router = useRouter()
  const [successData] = useState(() => getRegisterSuccessData())
  const [banner] = useState<BannerState>({
    type: "success",
    message: "Verifikasi berhasil. Akun Anda siap digunakan.",
  })

  useEffect(() => {
    if (!successData) {
      router.replace("/register")
    }
  }, [router, successData])

  if (!successData) {
    return null
  }

  return (
    <RegisterSuccessStep
      banner={banner}
      email={successData.email}
      fullName={successData.fullName}
      onLoginClick={clearRegisterFlowStorage}
    />
  )
}
