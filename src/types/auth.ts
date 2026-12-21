// بيانات المستخدم الأساسية
export interface User {
    id : string
    email : string
    recoveryEmail?: string | null
    createdAt : string
    updatedAt : string
}

// البيانات التي نرسلها في طلب تسجيل الدخول (Request Body)
export interface LoginCredentials {
    email : string
    password : string
}

// شكل الاستجابة من الـ API عند النجاح (Response)
export interface AuthResponse {
    user : User
    message ?: string
    token ?: string
}

export interface ApiErrorResponse {
    message : string
    error ?: Record<string, string[]>
}