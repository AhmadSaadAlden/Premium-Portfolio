import { prisma } from "@/lib/prisma";
import { jwtVerify } from "jose";
import { NextRequest, NextResponse } from "next/server";

// دالة مساعدة للتحقق من الأدمن
async function verifyAdmin(request:NextRequest) {
    const cookieHeader = request.headers.get('cookie') || ''
    const tokenMatch = cookieHeader?.match(/admin_token=([^;]+)/)
    const token = tokenMatch ? tokenMatch[1] : null
    
    if (!token) return false

    try{
        const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'fallback-secret')
        await jwtVerify(token, secret)
        return true
    } catch{
        return false
    }
}

//------------------------------------------------------------------------------------------------------------

// تحديث مهارة (PATCH)
export async function PATCH(
    request:NextRequest,
    {params} : {params: Promise<{id : string}>} 
) {
    try{
        const isAdmin = await verifyAdmin(request)
        if (!isAdmin) {
            return NextResponse.json(
                {error: 'غير مصرح لك, يرجى تسجيل الدخول'},
                {status: 401}
            )
        }

        const {id} = await params
        const body = await request.json()
        const updateSkill = await prisma.skill.update({
            where: {id},
            data: body
        })

        return NextResponse.json({
            success: true,
            message: 'تم تحديث المهارة بنجاح',
            data: updateSkill,
        }, {status: 200})

    } catch (error){
        console.error('Error updating skill,', error)
        return NextResponse.json(
            {error: 'حدث خطا اثناء تحديث المهارة'},
            {status: 500}
        )
    }
}


//----------------------------------------------------------------------------------------------

// حذف المهارة
export async function DELETE(
    request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const isAdmin = await verifyAdmin(request)
    if (!isAdmin) {
        return NextResponse.json(
            { error: 'غير مصرح لك، يرجى تسجيل الدخول' }, 
            { status: 401 }
        )
    }

    const { id } = await params

    await prisma.skill.delete({
      where: { id },
    })

    return NextResponse.json({ 
        success: true, 
        message: 'تم حذف المهارة بنجاح' 
    }, { status: 200 })
    
  } catch (error) {
    console.error('Error deleting skill:', error)
    return NextResponse.json({ error: 'حدث خطأ أثناء حذف المهارة' }, { status: 500 })
  }
}