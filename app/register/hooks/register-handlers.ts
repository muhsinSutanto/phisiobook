import type { Dispatch, FormEvent, SetStateAction } from "react"
import { AxiosError } from "axios"

import { isValidEmail, isValidPhone } from "@/lib/auth"

import type {
  IRegisterRequestDto,
  IRegisterResponseDto,
  IResendOtpResponseDto,
  IVerifyAccResponseDto,
} from "../types/auth"
import type { BannerState, FormErrors, RegisterForm } from "../types/form"
import {IBaseResponse} from "@/config/types/BaseResponse";

type BannerSetter = Dispatch<SetStateAction<BannerState>>
type ErrorsSetter = Dispatch<SetStateAction<FormErrors>>
type OtpSetter = Dispatch<SetStateAction<string>>

type CreateRegisterSubmitHandlerParams = {
  form: RegisterForm
  navigateToVerifyOtp: () => void
  saveDraft: (form: RegisterForm) => void
  submitRegister: (payload: IRegisterRequestDto) => Promise<IRegisterResponseDto>
  setBanner: BannerSetter
  setErrors: ErrorsSetter
}

type CreateVerifyOtpHandlerParams = {
  navigateToSuccess: () => void
  otpEmail: string
  otpCode: string
  setBanner: BannerSetter
  storeSuccessData: (response: IVerifyAccResponseDto) => void
  submitVerifyOtp: (payload: { email: string; otp: number }) => Promise<IVerifyAccResponseDto>
}

type CreateResendOtpHandlerParams = {
  resendOtpEmail: string
  resetOtpCountdown: () => void
  setBanner: BannerSetter
  setOtpCode: OtpSetter
  submitResendOtp: (payload: { email: string }) => Promise<IResendOtpResponseDto>
}

export function createHandleRegisterSubmit({
  form,
  navigateToVerifyOtp,
  saveDraft,
  submitRegister,
  setBanner,
  setErrors,
}: CreateRegisterSubmitHandlerParams) {
  return async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const nextErrors: FormErrors = {}

    if (!form.fullName.trim()) {
      nextErrors.fullName = "Nama lengkap wajib diisi."
    }

    if (!form.email.trim()) {
      nextErrors.email = "Email wajib diisi."
    } else if (!isValidEmail(form.email)) {
      nextErrors.email = "Masukkan email yang valid."
    }

    if (!form.phone.trim()) {
      nextErrors.phone = "Nomor handphone wajib diisi."
    } else if (!isValidPhone(form.phone)) {
      nextErrors.phone = "Masukkan nomor handphone yang valid."
    }

    if (!form.password.trim()) {
      nextErrors.password = "Kata sandi wajib diisi."
    } else if (form.password.length < 6) {
      nextErrors.password = "Kata sandi minimal 6 karakter."
    }

    if (!form.confirmPassword.trim()) {
      nextErrors.confirmPassword = "Konfirmasi kata sandi wajib diisi."
    } else if (form.confirmPassword !== form.password) {
      nextErrors.confirmPassword = "Konfirmasi kata sandi belum cocok."
    }

    setErrors(nextErrors)

    if (Object.keys(nextErrors).length > 0) {
      setBanner({
        type: "error",
        message: "Periksa kembali data pendaftaran Anda.",
      })
      return
    }

    try {
      const { confirmPassword: _confirmPassword, ...payload } = form
      await submitRegister(payload)
      setBanner({
        type: "success",
        message: "Kode OTP berhasil dikirim ke email Anda.",
      })
      saveDraft(form)
      navigateToVerifyOtp()
    } catch (error) {
      const axiosError = error as AxiosError<IBaseResponse<unknown>>
      const message = axiosError.response?.data?.message || "Pendaftaran gagal. Silakan coba lagi."

      setBanner({
        type: "error",
        message,
      })
    }
  }
}

export function createHandleVerifyOtp({
  navigateToSuccess,
  otpEmail,
  otpCode,
  setBanner,
  storeSuccessData,
  submitVerifyOtp,
}: CreateVerifyOtpHandlerParams) {
  return async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    if (otpCode.length < 4) {
      setBanner({
        type: "error",
        message: "Masukkan 4 digit kode OTP terlebih dahulu.",
      })
      return
    }

    try {
      const response = await submitVerifyOtp({
        email: otpEmail,
        otp: Number(otpCode),
      })

      setBanner({
        type: "success",
        message: response.message || "Verifikasi berhasil. Akun Anda siap digunakan.",
      })
      storeSuccessData(response)
      navigateToSuccess()
    } catch (error) {
      const axiosError = error as AxiosError<IBaseResponse<unknown>>
      const message = axiosError.response?.data?.message || "Verifikasi OTP gagal. Silakan coba lagi."

      setBanner({
        type: "error",
        message,
      })
    }
  }
}

export function createHandleResendOtp({
  resendOtpEmail,
  resetOtpCountdown,
  setBanner,
  setOtpCode,
  submitResendOtp,
}: CreateResendOtpHandlerParams) {
  return async () => {
    try {
      const response = await submitResendOtp({
        email: resendOtpEmail,
      })

      setBanner({
        type: "success",
        message: response.message || "Kode OTP baru sudah kami kirim ulang ke email Anda.",
      })
      setOtpCode("")
      resetOtpCountdown()
    } catch (error) {
      const axiosError = error as AxiosError<IBaseResponse<unknown>>
      const message = axiosError.response?.data?.message || "Gagal mengirim ulang OTP. Silakan coba lagi."

      setBanner({
        type: "error",
        message,
      })
    }
  }
}
