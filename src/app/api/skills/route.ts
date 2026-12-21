import { prisma } from "@/lib/prisma"
import { jwtVerify } from "jose"
import { NextResponse } from "next/server"

// جلب كل المهارات
export async function GET() {
    try{
        const skills = await prisma.skill.findMany({
            orderBy: {
                createdAt: 'desc'
            }
        })
        return NextResponse.json({success: true, data: skills}, {status: 200})
    } catch (error){
        console.error('Error fetching skills:', error)
        return NextResponse.json({error: 'حدث خطا في جلب المهارات'}, {status: 500})
    }
}


//----------------------------------------------------------------------------------------------------

// اضافة مهارة جديدة (محمي للأدمن فقط)
export async function POST(request: Request) {
    try{
        //التحقق من وجود التوكن وحمايته (جلب token في next.js api routes)
        const cookieHeader = request.headers.get('cookie')
        const tokenMatch = cookieHeader?.match(/admin_token=([^;]+)/)
        const token = tokenMatch ? tokenMatch[1] : null

        if (!token) {
            return NextResponse.json(
                {error: 'غير مصرح لك, يرجى تسجيل الدخول'}, 
                {status: 401}
            )
        }

        // التحقق من صلاحية وصحة التوكن باستخدام jose
        const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secret')
        try{
            await jwtVerify(token, secret)
        } catch (jwtError){
            console.error("JWT Verification Error:", jwtError);
            return NextResponse.json(
                {error: 'انتهيت صلاحية الجلسة او التوكن غير صالح'}, 
                {status: 401}
            )
        }

        //استلام بيانات المهارة من الطلب
        const {name, category, level} = await request.json()
        if (!name || !category) {
            return NextResponse.json(
                {error: 'اسم المهارة والفئة مطلبان اساسيان'},
                {status: 400}
            )
        }

        //حفظ المهارة في قاعدة البيانات عبر prisma
        const newSkill = await prisma.skill.create({
            data: {
                name,
                category,
                level: level || 'Beginner',
            },
        })

        return NextResponse.json({
            success: true,
            message: 'تم أضافة المهارة بنجاح',
            data: newSkill,
        }, {status: 201})
        
    } catch(error){
        console.error('Error creating skills:', error)
        return NextResponse.json(
            {error: 'حدث خطااثناء اضافة مهارة جديدة'}, 
            {status: 500}
        )
    }
}