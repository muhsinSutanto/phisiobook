import type { RegisterForm } from "../types/form"

type RegisterSuccessData = Pick<RegisterForm, "email" | "fullName">

const REGISTER_DRAFT_KEY = "register-draft"
const REGISTER_SUCCESS_KEY = "register-success"

function readStorage<T>(key: string): T | null {
  if (typeof window === "undefined") {
    return null
  }

  const rawValue = window.sessionStorage.getItem(key)
  if (!rawValue) {
    return null
  }

  try {
    return JSON.parse(rawValue) as T
  } catch {
    window.sessionStorage.removeItem(key)
    return null
  }
}

function writeStorage<T>(key: string, value: T) {
  if (typeof window === "undefined") {
    return
  }

  window.sessionStorage.setItem(key, JSON.stringify(value))
}

function removeStorage(key: string) {
  if (typeof window === "undefined") {
    return
  }

  window.sessionStorage.removeItem(key)
}

export function getRegisterDraft() {
  return readStorage<RegisterForm>(REGISTER_DRAFT_KEY)
}

export function saveRegisterDraft(form: RegisterForm) {
  writeStorage(REGISTER_DRAFT_KEY, form)
}

export function clearRegisterDraft() {
  removeStorage(REGISTER_DRAFT_KEY)
}

export function getRegisterSuccessData() {
  return readStorage<RegisterSuccessData>(REGISTER_SUCCESS_KEY)
}

export function saveRegisterSuccessData(data: RegisterSuccessData) {
  writeStorage(REGISTER_SUCCESS_KEY, data)
}

export function clearRegisterSuccessData() {
  removeStorage(REGISTER_SUCCESS_KEY)
}

export function clearRegisterFlowStorage() {
  clearRegisterDraft()
  clearRegisterSuccessData()
}
