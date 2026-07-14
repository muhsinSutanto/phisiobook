"use client"

import { useCallback, useEffect, useState } from "react"

export function useOtpCountdown(initialSeconds = 49) {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds)

  useEffect(() => {
    if (secondsLeft <= 0) {
      return
    }

    const timeoutId = window.setTimeout(() => {
      setSecondsLeft((currentValue) => currentValue - 1)
    }, 1000)

    return () => window.clearTimeout(timeoutId)
  }, [secondsLeft])

  const reset = useCallback(() => {
    setSecondsLeft(initialSeconds)
  }, [initialSeconds])

  return {
    secondsLeft,
    reset,
  }
}
