export type BookingStep = 1 | 2 | 3 | 4

export interface BookingState {
  currentStep: BookingStep
  selectedCityId: number | null
  selectedCity: string
  selectedDate: string | null
  selectedTime: string
  selectedTherapist: string | null
}

export const initialBookingState: BookingState = {
  currentStep: 1,
  selectedCityId: null,
  selectedCity: "",
  selectedDate: null,
  selectedTime: "",
  selectedTherapist: null,
}
