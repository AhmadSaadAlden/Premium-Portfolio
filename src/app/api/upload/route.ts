import { writeFile } from "fs/promises"
import { NextResponse, NextRequest } from "next/server"
import path from "path"
import { jwtVerify } from "jose"

// دالة مساعدة للتحقق من الأدمن
async function verifyAdmin(request: NextRequest) {
    const cookieHeader = request.headers.get('cookie') || ''
    const tokenMatch = cookieHeader.match(/admin_token=([^;]+)/)
    const token = tokenMatch ? tokenMatch[1] : null
    
    if (!token) return false

    try {
        const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secret')
        await jwtVerify(token, secret)
        return true
    } catch {
        return false
    }
}

export async function POST(req: NextRequest) {
    try {
        // التحقق من أن المستخدم مشرف (Admin) قبل السماح برفع أي ملف
        const isAdmin = await verifyAdmin(req)
        if (!isAdmin) {
            return NextResponse.json(
                { success: false, error: 'غير مصرح لك، يرجى تسجيل الدخول' },
                { status: 401 }
            )
        }

        const data = await req.formData()
        const file: File | null = data.get("file") as unknown as File

        if (!file) {
            return NextResponse.json(
                { success: false, error: "لم يتم ارفاق أي ملف" },
                { status: 400 }
            )
        }

        const bytes = await file.arrayBuffer()
        const buffer = Buffer.from(bytes)

        // إنشاء اسم فريد للملف لتجنب التكرار
        const uniqueSuffix = Date.now() + "_" + Math.round(Math.random() * 1e9)
        const sanitizedFilename = file.name.replace(/\s/g, "_")
        const filename = `${uniqueSuffix}-${sanitizedFilename}`

        // توجيه الحفظ مباشرة إلى مجلد المشاريع المنظم 
        const uploadDir = path.join(process.cwd(), "public", "assets", "images", "projects")
        const filepath = path.join(uploadDir, filename)

        // حفظ الملف محلياً
        await writeFile(filepath, buffer)

        // الرابط النسبي الذي سيعود للـ Frontend ويخزن في قاعدة البيانات
        const fileUrl = `/assets/images/projects/${filename}`
        return NextResponse.json({
            success: true,
            url: fileUrl,
            message: "تم رفع الملف بنجاح",
        })

    } catch (error) {
        console.log("Error uploading file:", error)
        return NextResponse.json(
            { success: false, error: "حدث خطأ أثناء رفع الملف" },
            { status: 500 }
        )
    }
}