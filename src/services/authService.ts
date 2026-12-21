import { API_ENDPOINT } from "@/constants/apiEndpoint";
import { ApiErrorResponse, AuthResponse, LoginCredentials, User } from "@/types/auth";

export const authService = {
    //-------------------------------------Login----------------------------------------------
    async login(credentials : LoginCredentials) : Promise<AuthResponse> {
        const response = await fetch(API_ENDPOINT.AUTH.LOGIN, {
            method : "POST",
            headers : {
                "Content-Type" : "application/json"
            },
            body : JSON.stringify(credentials),
            credentials : "include" // ضروري جداً لضمان حفظ واستقبال الـ HttpOnly Cookies
        })

        const data = await response.json()

        if (!response.ok) {
            const errorData = data as ApiErrorResponse
            throw new Error(errorData.message || "فشل التسجيل / Login faield")
        }
         return data as AuthResponse
    },


    //-------------------------------------Auth Me (جديد)--------------------------------------
    async getCurrentUser(): Promise<User> {
        const response = await fetch(API_ENDPOINT.AUTH.ME, {
            method: "GET",
            headers: {
                "Content-Type": "application/json",
            },
            credentials: "include", // يرسل admin_token تلقائياً
        })

        const data = await response.json()

        if (!response.ok) {
            const errorData = data as ApiErrorResponse
            throw new Error(errorData.message || "فشل جلب بيانات المستخدم")
        }

        // الاستجابة تعود على شكل { success: true, data: User }
        return data.data as User
    },


    //---------------------------------------Logout---------------------------------------
    async logout() : Promise<void> {
        await fetch(API_ENDPOINT.AUTH.LOGOUT, {
            method : "POST",
            credentials : "include"
        })
    }
}