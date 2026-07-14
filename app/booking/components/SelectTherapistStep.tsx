import Link from "next/link"
import { ChevronRight, Clock, Star, User } from "lucide-react"

import { useBooking } from "../hooks/useBooking"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { selectBookingState, setBookingTherapist } from "@/store/slices/bookingSlices"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"

export function SelectTherapistStep() {
  const dispatch = useAppDispatch()
  const { selectedCityId, selectedCity, selectedDate, selectedTime, selectedTherapist } = useAppSelector(selectBookingState)
  const parsedSelectedDate = selectedDate ? new Date(selectedDate) : undefined
  const { therapists, therapistsQuery } = useBooking(selectedCityId)
  const isLoading = therapistsQuery.isLoading
  const isError = therapistsQuery.isError

  const selectedTherapistName =
    selectedTherapist ? therapists.find((therapist) => therapist.code === selectedTherapist)?.name.split(",")[0] : "-"
  const selectedTherapistData = selectedTherapist
    ? therapists.find((therapist) => therapist.code === selectedTherapist)
    : undefined

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-chart-3 text-white">
          <User className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-bold">Pilih Terapis</h2>
        <p className="text-sm text-muted-foreground">Terapis tersedia di {selectedCity}</p>
      </div>

      <div className="space-y-3">
        {isLoading && <p className="text-sm text-muted-foreground">Memuat daftar terapis...</p>}
        {isError && <p className="text-sm text-destructive">Gagal memuat daftar terapis.</p>}
        {!isLoading && !isError && therapists.length === 0 && (
          <p className="text-sm text-muted-foreground">Belum ada terapis tersedia untuk kota ini.</p>
        )}
        {therapists.map((therapist) => (
          <button
            key={therapist.code}
            onClick={() => dispatch(setBookingTherapist(therapist.code))}
            className={`w-full rounded-xl border p-4 text-left transition-all ${
              selectedTherapist === therapist.code
                ? "border-primary bg-primary/5 shadow-sm"
                : "border-border hover:border-primary/50 hover:bg-secondary/50"
            }`}
          >
            <div className="flex items-start gap-3">
              <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-primary-foreground">
                <User className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold">{therapist.name}</h4>
                <p className="text-xs text-muted-foreground">{therapist.field}</p>
                <p className="mt-1 text-xs text-muted-foreground">{therapist.profile}</p>
                <div className="mt-2 flex items-center gap-3 text-xs">
                  <span className="flex items-center gap-1">
                    <Clock className="h-3 w-3" />
                    {therapist.yearOnField} tahun
                  </span>
                  <span className="flex items-center gap-1">
                    <Star className="h-3 w-3 fill-current text-chart-3" />
                    {therapist.rating}
                  </span>
                </div>
                <p className="mt-2 text-sm font-semibold text-primary">{therapist.price}</p>
              </div>
            </div>
          </button>
        ))}
      </div>

      <Card className="rounded-2xl bg-gradient-to-br from-primary/5 to-accent/5 p-6 shadow-sm">
        <h3 className="mb-4 text-sm font-semibold">Ringkasan Booking</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Lokasi</span>
            <span className="font-semibold">{selectedCity}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Tanggal</span>
            <span className="font-semibold">{parsedSelectedDate?.toLocaleDateString("id-ID")}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Waktu</span>
            <span className="font-semibold">{selectedTime}</span>
          </div>
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Terapis</span>
            <span className="font-semibold">{selectedTherapistName}</span>
          </div>
          <div className="border-t border-border pt-3">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium">Total</span>
              <span className="text-2xl font-bold">{selectedTherapistData?.price || "-"}</span>
            </div>
          </div>
        </div>
      </Card>

      <div className="pt-4">
        <Button
          size="lg"
          className="h-14 w-full rounded-full bg-gradient-to-r from-primary to-accent font-semibold shadow-lg hover:shadow-xl disabled:opacity-50"
          disabled={!(selectedTherapist !== null)}
          asChild={selectedTherapist !== null}
        >
          {selectedTherapist !== null ? (
            <Link href="/payment">
              Lanjut Pembayaran
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          ) : (
            <span>Pilih Terapis</span>
          )}
        </Button>
      </div>
    </div>
  )
}
