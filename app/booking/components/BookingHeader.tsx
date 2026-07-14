import Link from "next/link"
import { ArrowLeft } from "lucide-react"

import { Button } from "@/components/ui/button"

type BookingHeaderProps = {
  currentStep: number
  totalSteps: number
  onBack: () => void
}

export function BookingHeader({ currentStep, totalSteps, onBack }: BookingHeaderProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border bg-card/80 backdrop-blur-lg">
      <div className="px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="icon"
              className="rounded-full"
              onClick={currentStep === 1 ? undefined : onBack}
              asChild={currentStep === 1}
            >
              {currentStep === 1 ? (
                <Link href="/">
                  <ArrowLeft className="h-5 w-5" />
                </Link>
              ) : (
                <ArrowLeft className="h-5 w-5" />
              )}
            </Button>
            <div>
              <h1 className="text-lg font-bold">Booking</h1>
              <p className="text-xs text-muted-foreground">
                Step {currentStep} dari {totalSteps}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="px-4 pb-4">
        <div className="flex gap-2">
          {Array.from({ length: totalSteps }, (_, index) => index + 1).map((step) => (
            <div
              key={step}
              className={`h-1 flex-1 rounded-full transition-all ${step <= currentStep ? "bg-primary" : "bg-muted"}`}
            />
          ))}
        </div>
      </div>
    </header>
  )
}
