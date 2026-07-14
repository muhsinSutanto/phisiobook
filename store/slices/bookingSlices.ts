import { createSlice, type PayloadAction } from "@reduxjs/toolkit"
import type { RootState } from "@/store/store"

import { initialBookingState, type BookingState, type BookingStep } from "./index"

const bookingSlices = createSlice({
  name: "bookingState",
  initialState: initialBookingState,
  reducers: {
    nextBookingStep: (state) => {
      if (state.currentStep < 4) {
        state.currentStep = (state.currentStep + 1) as BookingStep
      }
    },
    prevBookingStep: (state) => {
      if (state.currentStep > 1) {
        state.currentStep = (state.currentStep - 1) as BookingStep
      }
    },
    setBookingStep: (state, action: PayloadAction<BookingStep>) => {
      state.currentStep = action.payload
    },
    setBookingCity: (state, action: PayloadAction<{ id: number; name: string }>) => {
      state.selectedCityId = action.payload.id
      state.selectedCity = action.payload.name
      state.selectedTherapist = null
    },
    setBookingDate: (state, action: PayloadAction<string | null>) => {
      state.selectedDate = action.payload
    },
    setBookingTime: (state, action: PayloadAction<string>) => {
      state.selectedTime = action.payload
    },
    setBookingTherapist: (state, action: PayloadAction<string | null>) => {
      state.selectedTherapist = action.payload
    },
    resetBookingState: () => initialBookingState,
  },
})

export const {
  nextBookingStep,
  prevBookingStep,
  setBookingStep,
  setBookingCity,
  setBookingDate,
  setBookingTime,
  setBookingTherapist,
  resetBookingState,
} = bookingSlices.actions

export const selectBookingState = (state: RootState): BookingState => state.bookingState

export default bookingSlices.reducer
