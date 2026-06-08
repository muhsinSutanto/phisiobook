"use client"

import type React from "react"
import { usePathname } from "next/navigation"

import { BottomNav } from "@/components/bottom-nav"

type AppShellProps = {
  children: React.ReactNode
}

export function AppShell({ children }: AppShellProps) {
  const pathname = usePathname()
  const hideBottomNav = ["/login", "/register", "/forgot-password"].some((route) => pathname.startsWith(route))

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      <div className="mx-auto min-h-screen max-w-[450px] bg-white shadow-2xl">
        <div className={hideBottomNav ? "" : "pb-20"}>{children}</div>
        {!hideBottomNav && <BottomNav />}
      </div>
    </div>
  )
}
