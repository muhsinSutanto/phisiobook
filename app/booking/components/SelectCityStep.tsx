import { ChevronRight, MapPin } from "lucide-react"

import { useBooking } from "../hooks/useBooking"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { selectBookingState, setBookingCity } from "@/store/slices/bookingSlices"
import { Button } from "@/components/ui/button"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

type SelectCityStepProps = {
  onNext: () => void
}

export function SelectCityStep({ onNext }: SelectCityStepProps) {
  const dispatch = useAppDispatch()
  const { selectedCityId } = useAppSelector(selectBookingState)
  const { cities, citiesQuery } = useBooking()
  const selectedCityValue = selectedCityId ? String(selectedCityId) : ""
  const isLoading = citiesQuery.isLoading
  const isError = citiesQuery.isError

  return (
    <div className="space-y-6">
      <div>
        <div className="mb-2 flex h-12 w-12 items-center justify-center rounded-full bg-primary text-primary-foreground">
          <MapPin className="h-6 w-6" />
        </div>
        <h2 className="text-2xl font-bold">Pilih Lokasi</h2>
        <p className="text-sm text-muted-foreground">Dimana lokasi sesi terapi Anda?</p>
      </div>

      <div className="space-y-3">
        <label className="text-sm font-medium">Kota atau Kabupaten</label>
        <Select
          value={selectedCityValue}
          onValueChange={(value) => {
            const selectedOption = cities.find((city) => String(city.id) === value)

            if (selectedOption) {
              dispatch(setBookingCity({ id: selectedOption.id, name: selectedOption.name }))
            }
          }}
        >
          <SelectTrigger className="h-14 rounded-xl border-border" disabled={isLoading || isError}>
            <SelectValue placeholder={isLoading ? "Memuat kota..." : isError ? "Gagal memuat kota" : "Pilih kota"} />
          </SelectTrigger>
          <SelectContent>
            {cities.map((city) => (
              <SelectItem key={city.id} value={String(city.id)}>
                {city.name}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
        {isError && <p className="text-xs font-medium text-destructive">Gagal memuat daftar kota.</p>}
      </div>

      <div className="pt-4">
        <Button
          size="lg"
          className="h-14 w-full rounded-full bg-gradient-to-r from-primary to-accent font-semibold shadow-lg hover:shadow-xl disabled:opacity-50"
          disabled={!selectedCityId}
          onClick={onNext}
        >
          Lanjut
          <ChevronRight className="ml-2 h-5 w-5" />
        </Button>
      </div>
    </div>
  )
}
