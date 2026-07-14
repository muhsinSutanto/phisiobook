"use client"

import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { nextBookingStep, prevBookingStep, selectBookingState } from "@/store/slices/bookingSlices"
import { BookingHeader } from "./components/BookingHeader"
import { SelectCityStep } from "./components/SelectCityStep"
import { SelectDateStep } from "./components/SelectDateStep"
import { SelectTherapistStep } from "./components/SelectTherapistStep"
import { SelectTimeStep } from "./components/SelectTimeStep"

const TOTAL_STEPS = 4

export default function BookingPage() {
  const dispatch = useAppDispatch()
  const { currentStep } = useAppSelector(selectBookingState)

  const handleNext = () => {
    if (currentStep < TOTAL_STEPS) {
      dispatch(nextBookingStep())
    }
  }

  const handleBack = () => {
    if (currentStep > 1) {
      dispatch(prevBookingStep())
    }
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      <BookingHeader currentStep={currentStep} totalSteps={TOTAL_STEPS} onBack={handleBack} />

      <main className="px-4 py-6">
        {currentStep === 1 && <SelectCityStep onNext={handleNext} />}

        {currentStep === 2 && <SelectDateStep onNext={handleNext} />}

        {currentStep === 3 && <SelectTimeStep onNext={handleNext} />}

        {currentStep === 4 && <SelectTherapistStep />}
      </main>
    </div>
  )
}
