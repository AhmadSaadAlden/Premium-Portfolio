import { prisma } from "@/lib/prisma"
import { jwtVerify } from "jose"
import { NextRequest, NextResponse } from "next/server"

//جلب كل المشاريع لعرضها في معرض الاعمال
export async function GET(request: NextRequest) {
    try{
        const { searchParams } = new URL(request.url)
        const pageParam = searchParams.get('page')
        const limitPage = searchParams.get('limit')

        // في حال طلب Pagination من الداشبورد أو أي واجهة أخرى
        if (pageParam && limitPage) {
            const page = Math.max(1, parseInt(pageParam, 10) || 1)
            const limit = Math.max(1, parseInt(limitPage, 10) || 6)
            const skip = (page - 1) * limit

            // جلب البيانات والعدد الكلي بالتوازي لسرعة الأداء
            const [projects, total] = await Promise.all([
                prisma.project.findMany({
                    skip,
                    take: limit,
                    orderBy: { createdAt: 'desc' },
                }),
                prisma.project.count()
            ])

            return NextResponse.json({
                success: true,
                data: projects,
                pagination: {
                    total,
                    page,
                    limit,
                    totalPages: Math.ceil(total / limit)
                },
            })
        }


        // السلوك الافتراضي (جلب الكل إذا لم يُمرر page و limit)
        const projects = await prisma.project.findMany({
            orderBy: {
                createdAt: 'desc'
            }
        })

        return NextResponse.json({
            success: true,
            data: projects
        }, {status: 200})

    } catch (error){
        console.error('Error fetching projects:', error)
        return NextResponse.json({
            error: 'حدث خطا اثناء جلب المشاريع'
        }, {status: 500})
    }
}

//---------------------------------------------------------------------------

// اضافة مشروع جديد (محمي للادمن فقط httpOnly cookie)
export async function POST(request:Request) {
    try{
        //  جلب الكوكيز والتحقق من وجود التوكن
        const cookieHeader = request.headers.get('cookie')
        const tokenMatch = cookieHeader?.match(/admin_token=([^;]+)/)
        const token = tokenMatch ? tokenMatch[1] : null

        if (!token) {
            return NextResponse.json(
                {error: 'غير مصرح لك, يرجى تسجيل الدخول اولاً'},
                {status: 401}
            )
        }

        // التحق من صحة التوكن
        const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secret')
        try{
            await jwtVerify(token, secret)
        } catch (jwtError){
            console.error('Jwt Error:', jwtError)
            return NextResponse.json(
                {error: 'انتهت صلاحية الجلسة أو التوكن غير صالح'},
                {status: 401}
            )
        }

        // استلام البيانات من  body
        const {title, description, image, tags, liveUrl, githubUrl, featured} = await request.json()
        if (!title || !description) {
            return NextResponse.json(
                {error: 'عنوان و وصف المشروع مطلوبان'},
                {status: 400}
            )
        }

        // انشاء المشروع داخل قاعدة البيانات
        const newProject = await prisma.project.create({
            data: {
                title,
                description,
                image: image || null,
                tags: Array.isArray(tags) ? tags : [],
                liveUrl: liveUrl || '#',
                githubUrl: githubUrl || 'https://github.com/AhmadSaadAlden',
                featured: featured ?? true,
            }
        })

        return NextResponse.json({
            success: true,
            message:'تم اضافة المشروع بنجاح',
            data: newProject
        }, {status: 201})
        
    } catch (error){
        console.error('Error Creating Project:', error)
        return NextResponse.json({
            error: 'حدث خطأ اثناء اضافة المشروع',
        }, {status: 500})
    }
}