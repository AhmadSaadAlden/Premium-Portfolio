import { jwtVerify } from "jose";
import { NextRequest, NextResponse } from "next/server";

export async function middleware(request:NextRequest) {
    const path = request.nextUrl.pathname
    //حماية اي مسار يبدأ في /admin (باستثناء صفحة تسجيل الدخول)
    if (path.startsWith('/dashboard') && path !== '/dashboard/login') {
        const token = request.cookies.get('admin_token')?.value

        if (!token) {
            // إذا لم يوجد توكن، أعد توجيهه لصفحة تسجيل الدخول
            return NextResponse.redirect(new URL('/dashboard/login', request.url))
        }

        try{
            // التحقق من صلاحية التوكن وشفرته السرية
            const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secret')
            await jwtVerify(token, secret)
            // التوكن صالح, اسمح له بالمرور
            return NextResponse.next()
        } catch (error) {
            console.error('Middleware token verfication faile:', error)
            // التوكن غير صالح أو منتهي الصلاحية، أعد توجيهه لصفحة الدخول
            return NextResponse.redirect(new URL('/dashboard/login', request.url))
        }
    }
    return NextResponse.next()
}

// تحديد المسارات التي سيراقبها هذا الـ Middleware
export const config = {
    matcher: '/dashboard/:path*',
}