import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import { Resend } from "resend"

// <-- تعديل: تم حذف const resend = new Resend(process.env.RESEND_API_KEY) من هنا لمنع انهيار البناء

export async function POST(req: Request) {
    try {
        const { email } = await req.json()
        if (!email) {
            return NextResponse.json(
                { error: "البريد الإلكتروني مطلوب" },
                { status: 400 }
            )
        }

        // 1. التحقق من وجود المستخدم في قاعدة البيانات عبر Prisma
        const user = await prisma.admin.findUnique({
            where: { email }
        })

        if (!user) {
            return NextResponse.json(
                { message: 'إذا كان البريد مسجلاً، سيتم إرسال رمز التحقق' },
                { status: 200 }
            )
        }

        // 2. توليد رمز عشوائي من 6 أرقام وتحديد وقت انتهاء الصلاحية بعد 15 دقيقة
        const resetToken = Math.floor(100000 + Math.random() * 900000).toString()
        const resetTokenExpiry = new Date(Date.now() + 15 * 60 * 1000)

        // 3. حفظ الرمز ووقت الانتهاء في قاعدة البيانات للمستخدم
        await prisma.admin.update({
            where: { email },
            data: { resetToken, resetTokenExpiry }
        })

        // 4. تحديد إيميل الاستلام الفعلي (إذا لم يكن موجوداً، نرسل لإيميل الداشبورد كخيار احتياطي)
        const targetEmail = user.recoveryEmail || user.email

        // <-- تعديل: التحقق من وجود المفتاح وإنشاء Resend داخل POST بدلاً من مستوى الملف
        const apiKey = process.env.RESEND_API_KEY
        if (!apiKey) {
            return NextResponse.json(
                { error: "خدمة البريد الإلكتروني غير مهيأة حالياً" },
                { status: 500 }
            )
        }
        const resend = new Resend(apiKey) // <-- تعديل

        // 5. إرسال الإيميل عبر Resend إلى إيميلك الحقيقي
        await resend.emails.send({
            from: 'Dashboard Security <onboarding@resend.dev>',
            to: targetEmail,
            subject: 'رمز إعادة تعيين كلمة السر',
            html: `
                <div style="font-family: Arial, sans-serif; direction: rtl; text-align: right; padding: 20px; background-color: #f9f9f9; border-radius: 8px;">
                <h2 style="color: #333;">إعادة تعيين كلمة السر</h2>
                <p>لقد طلبت إعادة تعيين كلمة السر الخاصة بلوحة التحكم.</p>
                <p>رمز التحقق الخاص بك هو:</p>
                <div style="background: #fff; padding: 15px; border: 1px solid #ddd; font-size: 24px; font-weight: bold; letter-spacing: 6px; color: #4F46E5; text-align: center; border-radius: 6px; margin: 20px 0;">
                    ${resetToken}
                </div>
                <p style="color: #666; font-size: 14px;">هذا الرمز صالح لمدة <strong>15 دقيقة</strong> فقط.</p>
                <p style="color: #999; font-size: 12px; margin-top: 30px;">إذا لم تقم بهذا الطلب، يرجى تجاهل هذه الرسالة.</p>
                </div>
            `,
        })

        return NextResponse.json(
            { message: 'تم إرسال رمز التحقق الى البريد الإلكتروني بنجاح' },
            { status: 200 }
        )

    } catch (error) {
        console.log("Forget Password Error:", error)
        return NextResponse.json(
            { error: "حدث خطأ أثناء إرسال البريد الإلكتروني" },
            { status: 500 }
        )
    }
}