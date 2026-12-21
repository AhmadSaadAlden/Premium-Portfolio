import { prisma } from "@/lib/prisma";
import { jwtVerify } from "jose";
import { cookies } from "next/headers";
import { NextResponse } from "next/server";

export async function PUT(req: Request) {
    try {
        // 1. التحقق من التوكن وصلاحية الجلسة
        const cookieStore = await cookies()
        const token = cookieStore.get("admin_token")?.value
        if (!token) {
            return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
        }

        const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secret')
        const { payload } = await jwtVerify(token, secret)
        const adminId = payload.id as string

        if (!adminId) {
            return NextResponse.json({ error: "رمز الجلسة غير صالح" }, { status: 401 })
        }

        // 2. قراءة البيانات المرسلة من الفرونت إند
        const body = await req.json()
        const { email, recoveryEmail } = body

        // 3. تحديث البيانات في قاعدة البيانات عبر Prisma
        const updatedAdmin = await prisma.admin.update({
            where: { id: adminId },
            data: {
                email,
                recoveryEmail,
            },
            select: {
                id: true,
                email: true,
                recoveryEmail: true,
                updatedAt: true,
            }
        })

        return NextResponse.json({
            success: true,
            message: "تم تحديث الملف الشخصي بنجاح",
            data: updatedAdmin,
        })

    } catch (error) {
        console.error("Update Profile Error:", error)
        return NextResponse.json(
            { error: "حدث خطأ أثناء تحديث البيانات" },
            { status: 500 }
        )
    }
}