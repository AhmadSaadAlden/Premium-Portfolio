export const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL || "/api"

export const API_ENDPOINT = {
    AUTH : {
        LOGIN : `${API_BASE_URL}/auth/login`,
        LOGOUT : `${API_BASE_URL}/auth/logout`,
        ME : `${API_BASE_URL}/auth/me`,
        UPDATE_PROFILE : `${API_BASE_URL}/auth/update/profile`,
        UPDATE_PASSWORD : `${API_BASE_URL}/auth/update/update-password`,
        FORGET_PASSWORD : {
            REQUEST : `${API_BASE_URL}/auth/forget-password/request`,
            VERIFY : `${API_BASE_URL}/auth/forget-password/verify`,
            RESET : `${API_BASE_URL}/auth/forget-password/reset`,
        },
    },
    SKILLS : {
        BASE : `${API_BASE_URL}/skills`,
        BY_ID : (id : string) => `${API_BASE_URL}/skills/${id}`,
    },
    PROJECTS : {
        BASE : `${API_BASE_URL}/projects`,
        BY_ID : (id : string) => `${API_BASE_URL}/projects/${id}`,
    },
    UPLOAD : `${API_BASE_URL}/upload`,
} as const
