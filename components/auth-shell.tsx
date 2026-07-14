import type React from "react"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Button } from "@/components/ui/button"

type AuthShellProps = {
  title: string
  description: string
  backHref: string
  children: React.ReactNode
  footerNote?: React.ReactNode
}

export function AuthShell({ title, description, backHref, children, footerNote }: AuthShellProps) {
  return (
    <div className="min-h-screen bg-background">
      <div className="relative overflow-hidden px-5 pb-10 pt-6">
        <div className="absolute inset-x-0 top-0 h-44 bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.16),_transparent_70%)]" />
        <div className="absolute -left-12 top-20 h-36 w-36 rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -right-10 top-28 h-32 w-32 rounded-full bg-accent/15 blur-3xl" />

        <div className="relative">
          <Button variant="ghost" size="icon" className="rounded-full border border-border/60 bg-white/80 shadow-sm" asChild>
            <Link href={backHref}>
              <ArrowLeft className="h-5 w-5" />
            </Link>
          </Button>

          <div className="mt-8 rounded-[2rem] border border-white/70 bg-white/90 p-6 shadow-[0_24px_80px_-48px_rgba(15,23,42,0.5)] backdrop-blur">
            <div className="mb-8">
              <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent shadow-lg shadow-primary/20">
                <span className="text-2xl font-bold text-primary-foreground">P</span>
              </div>
              <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
            </div>

            {children}
          </div>

          {footerNote && <div className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">{footerNote}</div>}
        </div>
      </div>
    </div>
  )
}
