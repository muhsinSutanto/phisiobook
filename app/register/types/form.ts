export type RegisterForm = {
    fullName: string
    email: string
    phone: string
    password: string
    confirmPassword: string
}

export type FormErrors = Partial<Record<keyof RegisterForm, string>>

export type BannerState =
    | {
    type: "success" | "error"
    message: string
}
    | null
