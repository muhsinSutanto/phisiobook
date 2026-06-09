import axios from "@/config/axios"
import { ENDPOINTS } from "@/config/constant/ENDPOINTS"
import {IBaseResponse} from "@/config/types/BaseResponse";

export interface IBookingCityDto {
  id: number
  name: string
}

export interface IBookingTherapistDto {
  code: string
  price: string
  name: string
  field: string
  profile: string
  yearOnField: number
  rating: number
}

export const BookingService = {
  getCities: async (): Promise<IBookingCityDto[]> => {
    const response = await axios.get<IBaseResponse<IBookingCityDto[]>>(ENDPOINTS.BOOKING.DROPDOWN_CITIES)

    return response.data?.data ?? []
  },
  getTherapists: async (cityId: number): Promise<IBookingTherapistDto[]> => {
    const response = await axios.get<IBaseResponse<IBookingTherapistDto[]>>(
      ENDPOINTS.BOOKING.DROPDOWN_THERAPIST.replace("{cityId}", String(cityId)),
    )

    return response.data?.data ?? []
  },
}
