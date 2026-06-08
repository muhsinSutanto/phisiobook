"use client";

import Axios from "axios";

import { toast } from "@/hooks/use-toast";
import { getData, removeData } from "@/hooks/useLocalStorage";

import { LOCALSTORAGE_KEY } from "./constant/localstorage";

export const axios = Axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000",
});


export interface ApiError {
    code: number;
    message: string;
    errors?: Record<string, string>;
    result: null;
}

let authRedirectScheduled = false;

const AUTH_ROUTES = ["/login", "/register", "/forgot-password"];

const getErrorMessage = (message: unknown, fallback: string) => {
    if (typeof message === "string" && message.trim()) {
        return message;
    }

    if (message && typeof message === "object") {
        const localizedMessage = (message as { msg_ind?: string }).msg_ind;
        if (typeof localizedMessage === "string" && localizedMessage.trim()) {
            return localizedMessage;
        }
    }

    return fallback;
};

// Add a request interceptor to add auth token and signature
axios.interceptors.request.use(
    async (config) => {
        if (typeof window === "undefined") {
            return config;
        }

        const token = getData(LOCALSTORAGE_KEY.TOKEN)
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Add a response interceptor to handle errors
axios.interceptors.response.use(
    (response) => response,
    async (error) => {
        if (typeof window === "undefined") {
            return Promise.reject(error);
        }

        const status = error.response?.status;
        const data = error.response?.data;

        if (status === 401) {
            const isAuthPage = AUTH_ROUTES.some((route) => window.location.pathname.startsWith(route));

            if (!isAuthPage) {
                removeData(LOCALSTORAGE_KEY.TOKEN);
                removeData(LOCALSTORAGE_KEY.USER);

                const msg = getErrorMessage(data?.message, "Sesi telah kedaluwarsa.");

                toast({
                    variant: "destructive",
                    title: msg.split(",")[0] || "Sesi telah kedaluwarsa.",
                    description: "Silakan login kembali untuk melanjutkan.",
                });

                if (!authRedirectScheduled) {
                    authRedirectScheduled = true;

                    window.setTimeout(() => {
                        window.location.assign("/login");
                    }, 1500);
                }
            }
        } else {
            console.error("API Error:", data?.message || error.message || "An error occurred");
        }

        return Promise.reject(error);
    }
);

export default axios;
