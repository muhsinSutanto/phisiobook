"use client"

import { useMutation } from "@tanstack/react-query"

import { AuthServices } from "../services/auth-services"
import type { ILoginRequestDto, ILoginResponseDto } from "../types/auth"

export function useAuth() {
  const loginMutation = useMutation<ILoginResponseDto, unknown, ILoginRequestDto>({
    mutationFn: AuthServices.login,
  })

  return {
    login: loginMutation.mutateAsync,
    loginMutation,
  }
}
