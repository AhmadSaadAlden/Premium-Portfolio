import z from "zod"

export const createPasswordSchema = (lang : 'ar' | 'en' = 'ar') => {
    return z.object({
        currentPassword: z.string().min(1, lang === 'ar' ? 'كلمة المرور الحالية مطلوبة' : 'Current password is required'),
        newPassword: z.string().min(6, lang === 'ar' ? 'كلمة المرور يجب أن تكون 6 أحرف على الأقل' : 'New password must be at least 6 characters'),
        confirmPassword: z.string().min(1, lang === 'ar' ? 'تأكيد كلمة المرور مطلوب' : 'Confirm password is required'),
    }).refine((data) => data.newPassword === data.confirmPassword, {
        message : lang === 'ar' ? 'كلمة المرور غير مطابقة' : 'Password do not match',
        path : ["confirmPassword"],
    })
}

export type PasswordFormValue = z.infer<ReturnType<typeof createPasswordSchema>>