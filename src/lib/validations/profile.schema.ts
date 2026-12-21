import * as z from 'zod'

// 1. Schema خاصة بتحديث معلومات الحساب والبريد
export const createProfileSchema = (lang: 'ar' | 'en') => {
    return z.object({
        email: z.string()
            .min(1, { message: lang === 'ar' ? 'البريد الإلكتروني مطلوب' : 'Email is required' })
            .email({ message: lang === 'ar' ? 'صيغة البريد الإلكتروني غير صحيحة' : 'Invalid email address' }),
        recoveryEmail: z.string().optional(),
    })
}

export type ProfileFormValues = z.infer<ReturnType<typeof createProfileSchema>>


// 2. Schema خاصة بتغيير كلمة السر (الحالية، الجديدة، التأكيد)
export const createPasswordSchema = (lang: 'ar' | 'en') => {
    return z.object({
        currentPassword: z.string()
            .min(1, { message: lang === 'ar' ? 'كلمة السر الحالية مطلوبة' : 'Current password is required' }),
        newPassword: z.string()
            .min(6, { message: lang === 'ar' ? 'يجب أن تكون كلمة السر 6 أحرف على الأقل' : 'Password must be at least 6 characters' }),
        confirmPassword: z.string()
            .min(1, { message: lang === 'ar' ? 'تأكيد كلمة المرور مطلوب' : 'Please confirm your password' }),
    }).refine((data) => data.newPassword === data.confirmPassword, {
        message: lang === 'ar' ? 'كلمة السر الجديدة وتأكيدها غير متطابقين' : 'The new password and confirmation do not match',
        path: ["confirmPassword"],
    })
}

export type PasswordFormValues = z.infer<ReturnType<typeof createPasswordSchema>>