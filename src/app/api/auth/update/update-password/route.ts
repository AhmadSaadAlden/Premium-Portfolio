import { prisma } from "@/lib/prisma";
import bcrypt from "bcryptjs";
import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function PUT(req:Request) {
    try {
        // 1. التحقق من التوكن وجلسة الأدمن عبر الكوكيز
        const cookieStore = await cookies()
        const token = cookieStore.get("admin_token")?.value
        if (!token) {
            return NextResponse.json(
                { error : 'Unauthrized'},
                { status : 401 }
            )
        }
        const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secrer')
        const { payload } = await jwtVerify(token, secret)
        const adminId = payload.id as string

        if (!adminId) {
            return NextResponse.json(
                { error : 'رمز الجلسة غير صالح'},
                { status : 401 }
            )
        }

        // 2. استقبال البيانات المرسلة من الفرونت إند
        const body = await req.json()
        const { currentPassword, newPassword} = body

        if (!currentPassword || !newPassword) {
            return NextResponse.json(
                { error : 'جميع الحقول مطلوبة'},
                { status : 400 }
            )
        }
        
        // 3. جلب الأدمن من قاعدة البيانات (مع كلمة السر المخزنة)
        const admin = await prisma.admin.findUnique({
            where : { id : adminId }
        })

        if (!admin) {
            return NextResponse.json(
                { error : "الأدمن غير موجود"},
                { status : 404 }
            )
        }

        // 4. مطابقة كلمة السر الحالية مع المخزنة في قاعدة البيانات
        const isPasswordValid = await bcrypt.compare(currentPassword, admin.password)
        if (!isPasswordValid) {
            return NextResponse.json(
                { error : "كلمة السر الحالية غير صحيحة" },
                { status : 400 }
            )
        }

        // 5. تشفير كلمة السر الجديدة
        const hashPassword = await bcrypt.hash(newPassword, 10)

        // 6. تحديث كلمة السر في قاعدة البيانات
        await prisma.admin.update({
            where : { id : adminId },
            data : {
                password : hashPassword
            }
        })

        return NextResponse.json({
            success : true,
            message : "تم تغيير كلمة المرور بنجاح"
        })

    } catch (error) {
        console.log("Update Password Error:", error)
       return NextResponse.json(
        { error : "حدث خطأ اثناء تغيير كلمة المرور"},
        { status : 500 }
       )
    }
}