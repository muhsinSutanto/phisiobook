import { ChevronRight, Clock } from "lucide-react"

import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { selectBookingState, setBookingTime } from "@/store/slices/bookingSlices"
import { Button } from "@/components/ui/button"

import { timeSlots } from "./booking-data"

type SelectTimeStepProps = {
  onNext: () => void
}

export function SelectTimeStep({ onNext }: SelectTimeStepProps) {
  const dispatch = useAppDispatch()
  const { selectedTime } = useAppSelector(selectBookingState)

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-chart-2 text-white">
          <Clock className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-bold">Pilih Waktu</h2>
        <p className="text-sm text-muted-foreground">Jam berapa yang sesuai untuk Anda?</p>
      </div>

      <div className="grid grid-cols-3 gap-3">
        {timeSlots.map((time) => (
          <Button
            key={time}
            variant={selectedTime === time ? "default" : "outline"}
            className={`h-14 rounded-xl text-base ${
              selectedTime === time
                ? "bg-primary text-primary-foreground hover:bg-primary/90"
                : "hover:bg-secondary"
            }`}
            onClick={() => dispatch(setBookingTime(time))}
          >
            {time}
          </Button>
        ))}
      </div>

      <div className="pt-4">
        <Button
          size="lg"
          className="h-14 w-full rounded-full bg-gradient-to-r from-primary to-accent font-semibold shadow-lg hover:shadow-xl disabled:opacity-50"
          disabled={!(selectedTime.trim().length > 0)}
          onClick={onNext}
        >
          Lanjut
          <ChevronRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}
