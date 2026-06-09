import { CalendarIcon, ChevronRight } from "lucide-react"

import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { selectBookingState, setBookingDate } from "@/store/slices/bookingSlices"
import { Button } from "@/components/ui/button"
import { Calendar } from "@/components/ui/calendar"

type SelectDateStepProps = {
  onNext: () => void
}

export function SelectDateStep({ onNext }: SelectDateStepProps) {
  const dispatch = useAppDispatch()
  const { selectedDate } = useAppSelector(selectBookingState)
  const parsedDate = selectedDate ? new Date(selectedDate) : undefined


  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-accent text-accent-foreground">
          <CalendarIcon className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-bold">Pilih Tanggal</h2>
        <p className="text-sm text-muted-foreground">Kapan Anda ingin melakukan sesi?</p>
      </div>

      <div>
        <Calendar
          mode="single"
          selected={parsedDate}
          onSelect={(val)=>{dispatch(setBookingDate(val ? val.toISOString() : null))}}
          disabled={(date) => date < new Date(new Date().setHours(0, 0, 0, 0))}
          className="w-full rounded-xl border border-border"
        />
      </div>

      <div className="pt-4">
        <Button
          size="lg"
          className="h-14 w-full rounded-full bg-gradient-to-r from-primary to-accent font-semibold shadow-lg hover:shadow-xl disabled:opacity-50"
          disabled={!parsedDate}
          onClick={onNext}
        >
          Lanjut
          <ChevronRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}
