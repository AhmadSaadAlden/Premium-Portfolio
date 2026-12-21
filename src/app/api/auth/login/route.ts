import { prisma } from "@/lib/prisma"
import { NextResponse } from "next/server"
import bcrypt from "bcryptjs"
import { SignJWT} from "jose"

export async function POST(request: Request) {
    try{
        const {email, password} = await request.json()

        // البحث عن الادمن في قاعدة البيانات
        const admin = await prisma.admin.findUnique({
            where: {email},
        })
        if (!admin) {
            return NextResponse.json({error: 'البريد الإلكتروني غير صحيح'}, {status: 401})
        }

        // مطايقة كلمة السر المشفرة
        const isPasswordValid = await bcrypt.compare(password, admin.password)
        if (!isPasswordValid) {
            return NextResponse.json({error: 'البريد الإلكتروني او كلمة السر غير صحيحة'}, {status: 401})
        }

        // توليد jwt Token باستخدام jose
        const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secret')
        const token = await new SignJWT({email: admin.email, id: admin.id})
            .setProtectedHeader({alg: 'HS256'})
            .setIssuedAt()
            .setExpirationTime('24h')
            .sign(secret)
        
        //إرسال token داخل httpOnly Cookie امنة
        const response = NextResponse.json({ success : true, message : 'تم تسجيل بنجاح'})
        response.cookies.set({
            name: 'admin_token',
            value: token,
            httpOnly: true, // تمنع الجافاسكريبت (مثل XSS) من قراءتها
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict', // تحمي من هجمات CSRF
            maxAge: 60 * 60 * 24, // 24 hour
            path: '/'
        })
        
        return response
    } catch(error){
        console.log('Login error', error)
        return NextResponse.json({error: 'خطأ في الخادم'}, {status: 500})
    }
}