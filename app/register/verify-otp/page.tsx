"use client"

import {useEffect, useMemo, useState} from "react"
import {useRouter} from "next/navigation"

import {useOtpCountdown} from "@/hooks/use-otp-countdown"

import {RegisterOtpStep} from "../components/register-otp-step"
import {useAuth} from "../hooks/useAuth"
import {createHandleResendOtp, createHandleVerifyOtp} from "../hooks/register-handlers"
import {getRegisterDraft, saveRegisterSuccessData} from "../hooks/register-storage"
import {BannerState, RegisterForm} from "../types/form"

export default function RegisterVerifyOtpPage() {
    const router = useRouter()
    const {resendOtp, resendOtpMutation, verifyAcc, verifyAccMutation} = useAuth()
    const [form] = useState<RegisterForm | null>(() => getRegisterDraft())
    const [banner, setBanner] = useState<BannerState>(
        form
            ? {
                type: "success",
                message: "Kode OTP berhasil dikirim ke email Anda.",
            }
            : null,
    )
    const [otpCode, setOtpCode] = useState("")
    const {secondsLeft, reset} = useOtpCountdown()

    useEffect(() => {
        if (!form) {
            router.replace("/register")
        }
    }, [form, router])

    const maskedEmail = useMemo(() => form?.email || "akun Anda", [form?.email])

    const handleVerifyOtp = createHandleVerifyOtp({
        navigateToSuccess: () => router.push("/register/success"),
        otpEmail: form?.email || "",
        otpCode,
        setBanner,
        storeSuccessData: (response) => {
            if (!form) {
                return
            }

            saveRegisterSuccessData({
                email: response.email || form.email,
                fullName: response.fullName || form.fullName,
            })
        },
        submitVerifyOtp: verifyAcc,
    })

    const handleResendOtp = createHandleResendOtp({
        resendOtpEmail: form?.email || "",
        resetOtpCountdown: reset,
        setBanner,
        setOtpCode,
        submitResendOtp: resendOtp,
    })

    if (!form) {
        return null
    }

    return (
        <RegisterOtpStep
            banner={banner}
            isSubmitting={verifyAccMutation.isPending || resendOtpMutation.isPending}
            maskedEmail={maskedEmail}
            otpCode={otpCode}
            secondsLeft={secondsLeft}
            onChangeOtp={setOtpCode}
            onResendOtp={handleResendOtp}
            onSubmit={handleVerifyOtp}
        />
    )
}
