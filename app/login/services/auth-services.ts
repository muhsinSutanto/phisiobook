import type { AxiosResponse } from "axios"

import axios from "@/config/axios"
import { ENDPOINTS } from "@/config/constant/ENDPOINTS"
import type { IBaseResponse } from "@/config/types/BaseResponse"

import type { ILoginRequestDto, ILoginResponseDto } from "../types/auth"

export const AuthServices = {
  login: async (payload: ILoginRequestDto): Promise<ILoginResponseDto> => {
    const response = await axios.post<
      IBaseResponse<ILoginResponseDto>,
      AxiosResponse<IBaseResponse<ILoginResponseDto>>,
      ILoginRequestDto
    >(ENDPOINTS.AUTH.LOGIN, payload)

    return response.data?.data as ILoginResponseDto
  },
}
