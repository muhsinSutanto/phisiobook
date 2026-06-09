"use client"

import { useQuery } from "@tanstack/react-query"

import { BookingService, type IBookingCityDto, type IBookingTherapistDto } from "../services/bookingService"

export function useBooking(cityId?: number | null) {
  const citiesQuery = useQuery<IBookingCityDto[]>({
    queryKey: ["booking", "dropdown-cities"],
    queryFn: BookingService.getCities,
  })

  const therapistsQuery = useQuery<IBookingTherapistDto[]>({
    queryKey: ["booking", "dropdown-therapist", cityId],
    queryFn: () => BookingService.getTherapists(cityId as number),
    enabled: Boolean(cityId),
  })

  return {
    cities: citiesQuery.data ?? [],
    citiesQuery,
    therapists: therapistsQuery.data ?? [],
    therapistsQuery,
  }
}
