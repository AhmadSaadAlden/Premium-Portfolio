import { z } from 'zod'

// 1. Schema تسجيل الدخول
export const loginSchema = z.object({
    email: z.string()
        .min(1, { message: "البريد الإلكتروني مطلوب / Email is required" })
        .email({ message: "صيغة البريد الإلكتروني غير صحيحة / Invalid email address" }),
    password: z.string()
        .min(6, { message: "كلمة المرور يجب أن تكون 6 أحرف على الأقل / Password must be at least 6 characters" }),
})

export type LoginInput = z.infer<typeof loginSchema>


// 2. Schema الخطوة الأولى: طلب استعادة كلمة السر (إدخال الإيميل)
export const forgotPasswordSchema = z.object({
    email: z.string()
        .min(1, { message: "البريد الإلكتروني مطلوب / Email is required" })
        .email({ message: "صيغة البريد الإلكتروني غير صحيحة / Invalid email address" }),
})

export type ForgotPasswordInput = z.infer<typeof forgotPasswordSchema>


// 3. Schema الخطوة الثانية: التحقق من الرمز (6 أرقام)
export const verifyTokenSchema = z.object({
    token: z.string()
        .length(6, { message: "رمز التحقق يجب أن يكون 6 أرقام / Token must be exactly 6 digits" }),
})

export type VerifyTokenInput = z.infer<typeof verifyTokenSchema>


// 4. Schema الخطوة الثالثة: تعيين كلمة سر جديدة وتأكيدها
export const resetPasswordSchema = z.object({
    password: z.string()
        .min(6, { message: "كلمة المرور يجب أن تكون 6 أحرف على الأقل / Password must be at least 6 characters" }),
    confirmPassword: z.string()
        .min(1, { message: "تأكيد كلمة المرور مطلوب / Please confirm your password" }),
}).refine((data) => data.password === data.confirmPassword, {
    message: "كلمات المرور غير متطابقة / Passwords do not match",
    path: ["confirmPassword"], // تحديد مكان ظهور رسالة الخطأ
})

export type ResetPasswordInput = z.infer<typeof resetPasswordSchema>