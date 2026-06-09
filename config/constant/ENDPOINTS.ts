export const ENDPOINTS = {
    AUTH: {
        LOGIN: "/auth/login",
        REGISTER: "/auth/register",
        VERIFY_ACC: "/auth/verify-acc",
        RESEND_OTP: "/auth/resend-otp",
    },
    BOOKING: {
        DROPDOWN_CITIES: "/booking/dropdown-cities",
        DROPDOWN_THERAPIST: "/booking/dropdown-therapist/{cityId}",
    },
    INDICATOR: {
        PAGE: "/indicator/paged",
        CREATE: "/indicator/create",
        CATEGORY_DROPDOWN: "/indicator/category-dropdown",
        DETAIL: "/indicator/detail/{code}"
    },
    REPLIES: {
        INITIALIZE: "/management/replies/initialize",
        BY_LANG: "/management/replies/{langCode}",
        DETAIL: "/management/replies/{langCode}/{stepName}",
    },
    SESSIONS: {
        CURRENT: "/management/sessions",
        CREATE: "/management/sessions",
        TIMELINE: "/management/sessions/{phoneNumber}",
    },
    WA_SESSIONS: {
        LIST: "/management/wa/sessions",
        CREATE: "/management/wa/sessions",
        QR: "/management/wa/sessions/qr",
        LOGOUT: "/management/wa/sessions/logout/{sessionName}",
    },
    MODEL_REPORT: {
        SUMMARY: "/management/model/summary",
        SUMMARY_BY_LABEL: "/management/model/summary-by-label",
        LOGS: "/management/model/logs",
        DETAIL: "/management/model/logs/{id}",
        UPDATE_ACTUAL_LABEL: "/management/model/logs/{id}/actual-label",
    },
    MODEL_TUNING: {
        UPDATE_MODEL: "/update-model",
    },
}
