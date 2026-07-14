export interface ILoginRequestDto {
  email: string
  password: string
  timezone: string
}

export interface ILoginResponseDto {
  email: string
  code: string
  token: string
  isVerified: boolean
}
