import { NextResponse } from "next/server"

export async function POST() {
    try{
        // إنشاء استجابة تفيد بنجاح تسجيل الخروج
        const response = NextResponse.json({
            success: true,
            message: 'تم تسجيل الخروج بنجاح'
        }, {status: 200})

        // تصفير وتهديم الـ Cookie عبر جعل مدة صلاحيتها صفر (Max-Age=0)
        response.cookies.set({
            name: 'admin_token',
            value: '',
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'strict',
            expires: new Date(0),
            path: '/',
        })

        return response
    } catch (error) {
        console.error('Logout Error:', error)
        return NextResponse.json(
            {error: 'حدث خطا اثناء تسجيل الخروج'},
            {status: 500}
        )
    }
}