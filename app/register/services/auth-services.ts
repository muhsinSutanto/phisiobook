import type {AxiosResponse} from "axios"

import axios from "@/config/axios"
import {ENDPOINTS} from "@/config/constant/ENDPOINTS"

import type {
    IResendOtpRequestDto,
    IResendOtpResponseDto,
    IRegisterRequestDto,
    IRegisterResponseDto,
    IVerifyAccRequestDto,
    IVerifyAccResponseDto,
} from "../types/auth"
import {IBaseResponse} from "@/config/types/BaseResponse";

export const AuthServices = {
    register: async (payload: IRegisterRequestDto): Promise<IRegisterResponseDto> => {
        const response = await axios.post<IBaseResponse<IRegisterResponseDto>, AxiosResponse<IBaseResponse<IRegisterResponseDto>>, IRegisterRequestDto>(
            ENDPOINTS.AUTH.REGISTER,
            payload,
        )

        return response.data?.data as IRegisterResponseDto
    },
    verifyAcc: async (payload: IVerifyAccRequestDto): Promise<IVerifyAccResponseDto> => {
        const response = await axios.post<
            IBaseResponse<IVerifyAccResponseDto>,
            AxiosResponse<IBaseResponse<IVerifyAccResponseDto>>,
            IVerifyAccRequestDto
        >(ENDPOINTS.AUTH.VERIFY_ACC, payload)

        return response.data?.data as IVerifyAccResponseDto
    },
    resendOtp: async (payload: IResendOtpRequestDto): Promise<IResendOtpResponseDto> => {
        const response = await axios.post<
            IBaseResponse<IResendOtpResponseDto>,
            AxiosResponse<IBaseResponse<IResendOtpResponseDto>>,
            IResendOtpRequestDto
        >(ENDPOINTS.AUTH.RESEND_OTP, payload)

        return response.data?.data as IResendOtpResponseDto
    },
}
