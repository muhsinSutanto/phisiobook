import type { RegisterForm } from "./form"

export interface IRegisterRequestDto {
  fullName: RegisterForm["fullName"]
  email: RegisterForm["email"]
  phone: RegisterForm["phone"]
  password: RegisterForm["password"]
}

export interface IRegisterResponseDto {
  code: string
}

export interface IVerifyAccRequestDto {
  email: RegisterForm["email"]
  otp: number
}

export interface IVerifyAccResponseDto {
  email?: string
  fullName?: string
  message?: string
}

export interface IResendOtpRequestDto {
  email: RegisterForm["email"]
}

export interface IResendOtpResponseDto {
  message?: string
}
