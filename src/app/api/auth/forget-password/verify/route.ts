import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"

export async function POST(req:Request) {
    try {
        const {email, token} = await req.json()
        if (!email || !token) {
            return NextResponse.json(
                { error : "البريد الإلكتروني ورمز التحقق مطلوبان"}
            )
        }

        // 1. البحث عن المستخدم في قاعدة البيانات
        const user = await prisma.admin.findUnique({
            where : {email}
        })

        if (!user || !user.resetToken || !user.resetTokenExpiry) {
            return NextResponse.json(
                { error : 'طلب غير صالح او منتهي الصلاحية'},
                { status : 400 }
            )
        }

        // 2. التحقق من تطابق الرمز المدخل مع المخزن في الداتا بيز
        if (user.resetToken !== token) {
            return NextResponse.json(
                { error : 'رمز التحقق غير صحيح'},
                { status : 400 }
            )
        }

        // 3. التحقق من أن وقت الصلاحية لم ينتهِ (مقارنة الوقت الحالي بوقت الانتهاء)
        if (new Date() > new Date(user.resetTokenExpiry)) {
            return NextResponse.json(
                { error : 'انتهت صلاحية الرمز يرجى طلب رمز جديد'},
                { status : 400}
            )
        }

        return NextResponse.json(
            { message : 'تم التحقق من الرمز بنجاح'},
            { status : 200}
        )
        
    } catch ( error ){
        console.log('Verify Token Error:', error)
        return NextResponse.json(
            { error : 'حدث خطأ في السيرفر'},
            { status : 500 }
        )
    }
}