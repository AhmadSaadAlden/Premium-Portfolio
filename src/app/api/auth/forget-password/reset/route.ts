import { prisma } from "@/lib/prisma"
import bcrypt from "bcryptjs"
import { NextResponse } from "next/server"

export async function POST(req:Request) {
    try{
        const {email, token, newPassword} = await req.json()
        if (!email || !token || !newPassword) {
            return NextResponse.json(
                { error : "جميع البيانات مطلوبة"},
                { status : 400 }
            )
        }

        // 1. البحث عن المشرف في قاعدة البيانات
        const user = await prisma.admin.findUnique({
            where : { email }
        })

        if (!user || user.resetToken !== token || !user.resetTokenExpiry) {
            return NextResponse.json(
                { error : "عملية غير مصرح بها أو الرمز غير صحيح"},
                { status : 400 }
            )
        }

        // 2. التحقق من انتهاء صلاحية الرمز
        if (new Date() > new Date(user.resetTokenExpiry)) {
            return NextResponse.json(
                { error : "انتهت صلاحيةالرمز, يرجى طلبه مجدداَ"},
                { status : 400 }
            )
        }

        // 3. تشفير كلمة السر الجديدة باستخدام bcrypt
        const hashedPassword = await bcrypt.hash(newPassword, 10)

        // 4. تحديث كلمة السر في قاعدة البيانات وتصفير حقول الاستعادة لضمان عدم استخدام الرمز مرتين
        await prisma.admin.update({
            where : { email },
            data : {
                password : hashedPassword,
                resetToken : null,
                resetTokenExpiry : null,
            }
        })

        return NextResponse.json(
            { message : "تم تغير كلمة السر بنجاح"},
            { status : 200 }
        )
        
    } catch (error) {
        console.log("Reset Password Error", error)
        return NextResponse.json(
            { error : "حدث خطأ اثناء تحديث كلمةالسر"},
            { status : 500 }
        )
    }
}