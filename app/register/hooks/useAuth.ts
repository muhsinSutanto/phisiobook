"use client"

import { useMutation } from "@tanstack/react-query"

import { AuthServices } from "../services/auth-services"
import type {
  IResendOtpRequestDto,
  IResendOtpResponseDto,
  IRegisterRequestDto,
  IRegisterResponseDto,
  IVerifyAccRequestDto,
  IVerifyAccResponseDto,
} from "../types/auth"

export function useAuth() {
  const registerMutation = useMutation<IRegisterResponseDto, unknown, IRegisterRequestDto>({
    mutationFn: AuthServices.register,
  })
  const verifyAccMutation = useMutation<IVerifyAccResponseDto, unknown, IVerifyAccRequestDto>({
    mutationFn: AuthServices.verifyAcc,
  })
  const resendOtpMutation = useMutation<IResendOtpResponseDto, unknown, IResendOtpRequestDto>({
    mutationFn: AuthServices.resendOtp,
  })

  return {
    register: registerMutation.mutateAsync,
    registerMutation,
    verifyAcc: verifyAccMutation.mutateAsync,
    verifyAccMutation,
    resendOtp: resendOtpMutation.mutateAsync,
    resendOtpMutation,
  }
}
