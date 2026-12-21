import { prisma } from "@/lib/prisma";
import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function GET() {
    try {
        // 1. قراءة الـ admin_token من الكوكيز 
        const cookieStore = await cookies()
        const token = cookieStore.get("admin_token")?.value
        if (!token) {
            return NextResponse.json(
                { error : 'Unauthorized'},
                { status : 401 }
            )
        }
        

        // 2. التحقق من التوكن وفك تشفيره باستخدام jose
        const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secret')
        const { payload } = await jwtVerify(token,secret)
        const adminId = payload.id as string

        if (!adminId) {
            return NextResponse.json(
                { error : "رمز الجلسة غير صالح"},
                { status : 401 }
            )
        }

        // 3. جلب بيانات الأدمن من قاعدة البيانات (بدون كلمة السر)
        const admin = await prisma.admin.findUnique({
            where : { id : adminId },
            select : {
                id : true,
                email : true,
                recoveryEmail : true,
                createdAt : true,
                updatedAt : true
            }
        })

        if (!admin) {
            return NextResponse.json(
                { error : "الأدمن غير موجود في قاعدة البيانات"},
                { status : 404 },
            )
        }

        // 4. إرجاع بيانات الأدمن بنجاح
        return NextResponse.json({ 
            success : true ,
            data : admin,
        })
    } catch (error) {
        console.error("Auth Me Error:", error)
        return NextResponse.json(
            { error: "جلسة غير صالحة أو منتهية الصلاحية" },
            { status: 401 }
        )
    }
}