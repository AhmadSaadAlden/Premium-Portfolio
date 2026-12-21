import { PrismaClient } from "@prisma/client"
import bcrypt from "bcryptjs"

const prisma = new PrismaClient()

async function main() {
    // 1. إنشاء حساب الـ Admin
    const adminEmail = 'admin@portfolio.com'

    // 1. التعامل مع حساب الأدمن بأمان تام (لا يتم تغيير الباسورد أبداً إن وجد)
    const existingAdmin = await prisma.admin.findUnique({
        where: { email: adminEmail }
    })

    if (!existingAdmin) {
        const hashedPassword = await bcrypt.hash('Ahm@123@ad#', 10)
        await prisma.admin.create({
            data: {
                email: adminEmail,
                recoveryEmail: 'ahmadsaad01045@gmail.com',
                password: hashedPassword
            }
        })
        console.log('✅ تم إنشاء حساب الأدمن الافتراضي لأول مرة بنجاح.')
    } else {
        console.log('ℹ️ حساب الأدمن موجود مسبقاً، تم الحفاظ على كلمة السر الحالية للمشرف بأمان.')
    }

    // 3. قائمة المشاريع الـ 5 الحقيقية من ملف projects.ts
    const realProjects = [
        {
        id: 'proj-1',
        title: 'project1Title',
        description: 'project1Desc',
        image: '/assets/images/projects/Portfolio.png',
        tags: ['Next.js', 'React', 'Shadcn Ui', 'Tailwind CSS', 'Redux Toolkit', 'TypeScript', 'Responsive Design', 'Vercel', 'Git-Hub'],
        githubUrl: 'https://github.com/AhmadSaadAlden',
        liveUrl: '#',
        featured: true
        },
        {
        id: 'proj-2',
        title: 'project2Title',
        description: 'project2Desc',
        image: '/assets/images/projects/education.png',
        tags: ['Next.js', 'React.js', 'Redux Toolkit', 'TypeScript', 'Tailwind CSS', 'Responsive Design', 'Vercel', 'Git-Hub'],
        githubUrl: 'https://github.com/AhmadSaadAlden/Learn-Hub',
        liveUrl: 'https://learn-hub-nine-delta.vercel.app/',
        featured: true
        },
        {
        id: 'proj-3',
        title: 'project3Title',
        description: 'project3Desc',
        image: '/assets/images/projects/eshop.png',
        tags: ['React.js', 'React-Router', 'React-Hooks', 'Tailwind CSS', 'Responsive Design', 'Vercel', 'Git-Hub'],
        githubUrl: 'https://github.com/AhmadSaadAlden/React-Ecommerce-Esop/',
        liveUrl: 'https://react-ecommerce-esop.vercel.app/',
        featured: true
        },
        {
        id: 'proj-4',
        title: 'project4Title',
        description: 'project4Desc',
        image: '/assets/images/projects/dashboard.png',
        tags: ['React.js', 'React-Router', 'React-Hooks', 'Tailwind CSS', 'TypeScript', 'RESTFULL API', 'Responsive Design', 'Vercel', 'Git-Hub'],
        githubUrl: 'https://github.com/AhmadSaadAlden/Dashboard',
        liveUrl: 'https://dashboard-flame-sigma-81.vercel.app/',
        featured: true
        },
        {
        id: 'proj-5',
        title: 'project5Title',
        description: 'project5Desc',
        image: '/assets/images/projects/mediaTok.png',
        tags: ['HTML', 'CSS', 'JS', 'Responsive Design', 'Git-Hub'],
        githubUrl: 'https://github.com/AhmadSaadAlden/media-Tok',
        liveUrl: 'https://ahmadsaadalden.github.io/media-Tok/',
        featured: true
        }
    ]
    // 3. تحديث أو إدخال المشاريع بذكاء بدل الـ deleteMany المدمر
    for (const project of realProjects) {
        await prisma.project.upsert({
            where: { id: project.id }, // بالاعتماد على عنوان المشروع كمفتاح فريد
            update: {
                description: project.description,
                image: project.image, // يضمن تحديث مسار الصورة الصحيح تلقائياً عند أي تعديل بالكود
                tags: project.tags,
                githubUrl: project.githubUrl,
                liveUrl: project.liveUrl,
                featured: project.featured
            },
            create: project
        })
    }
    console.log('تم تحديث وإدخال المشاريع بسلام ودون مسح البيانات الحالية!')
    
    // قائمة مهارات الحقيقة من ملف skills.ts
    const realSkills = [
        // Front-End
        { id: 'skill-react-js', name: 'React.js', category: 'frontend', level: 'Advanced' },
        { id: 'skill-nextjs-app-router', name: 'Next.js (App Router)', category: 'frontend', level: 'Advanced' },
        { id: 'skill-typescript', name: 'TypeScript', category: 'frontend', level: 'Advanced' },
        { id: 'skill-tailwind-css', name: 'Tailwind CSS', category: 'frontend', level: 'Expert' },
        { id: 'skill-bootstrap', name: 'BootStrap', category: 'frontend', level: 'Advanced' },
        { id: 'skill-shadcn-ui', name: 'Shadcn UI', category: 'frontend', level: 'Advanced' },
        { id: 'skill-html-css-js', name: 'HTML5 / CSS3 / JavaScript (ES6+)', category: 'frontend', level: 'Expert' },
        { id: 'skill-responsive-design', name: 'Responsive Designe', category: 'frontend', level: 'Advanced' },

        // State & Logic
        { id: 'skill-redux-toolkit', name: 'Redux Toolkit', category: 'stateAndLogic', level: 'Advanced' },
        { id: 'skill-restful-apis', name: 'RESTful APIs Integration', category: 'stateAndLogic', level: 'Advanced' },
        { id: 'skill-websocket', name: 'WebSocket (Real-time)', category: 'stateAndLogic', level: 'Intermediate' },
        { id: 'skill-i18n-rtl-ltr', name: 'i18n & RTL/LTR Architecture', category: 'stateAndLogic', level: 'Expert' },

        // Backend & Databases
        { id: 'skill-nextjs-route-handlers', name: 'Next.js Route Handlers', category: 'backend', level: 'Advanced' },
        { id: 'skill-postgresql', name: 'PostgreSQL', category: 'backend', level: 'Intermediate' },
        { id: 'skill-prisma-orm', name: 'Prisma ORM', category: 'backend', level: 'Intermediate' },

        // Tools & Ecosystem
        { id: 'skill-git-github', name: 'Git & GitHub', category: 'toolsAndWorkflow', level: 'Advanced' },
        { id: 'skill-figma', name: 'Figma (UI/UX & Design)', category: 'toolsAndWorkflow', level: 'Advanced' },
        { id: 'skill-postman', name: 'Postman (API Testing)', category: 'toolsAndWorkflow', level: 'Advanced' },
        { id: 'skill-vercel-deployment', name: 'Vercel Deployment', category: 'toolsAndWorkflow', level: 'Advanced' },
        { id: 'skill-vscode-devtools', name: 'VS Code & Web Dev Tools', category: 'toolsAndWorkflow', level: 'Expert' },
    ] as const;

    for (const skill of realSkills) {
        await prisma.skill.upsert({
            where: { id: skill.id },
            create: {
                id: skill.id,
                name: skill.name,
                category: skill.category,
                level: skill.level,
            },
            update: {
                name: skill.name,
                category: skill.category,
                level: skill.level,
            },
        });
    }
}

main()
    .catch((e) => {
        console.error('❌ حدث خطأ أثناء الـ Seeding:', e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })