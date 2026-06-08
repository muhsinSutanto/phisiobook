export const DEMO_OTP_CODE = "2222"

export function isValidEmail(value: string) {
  return /\S+@\S+\.\S+/.test(value)
}

export function isValidPhone(value: string) {
  return value.replace(/\D/g, "").length >= 9
}

export function formatOtpCountdown(secondsLeft: number) {
  return `00:${String(secondsLeft).padStart(2, "0")}`
}
