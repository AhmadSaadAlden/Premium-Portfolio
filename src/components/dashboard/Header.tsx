"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { dashboardTranslations } from "@/data/dashboard-translations"
import { useAppSelector } from "@/store/hooks"
import { ChevronLeft, ChevronRight, Menu, ExternalLink } from "lucide-react"
import { Button } from "@/components/ui/button"
import ThemeToogle from "@/components/features/theme/ThemeToggle"
import LanguageSwitcher from "@/components/features/language/LanguageSwitcher"
import AdminProfileDropdown from "./AdminProfileDropdown"

interface HeaderProps {
  onOpenMobileSidebar: () => void
}

export function Header({ onOpenMobileSidebar }: HeaderProps) {
  const pathname = usePathname()
  // جلب اللغة الحالية من الـ Redux (افتراضياً 'ar')
  const currentLang = useAppSelector((state) => state.language.language || 'ar') as 'ar' | 'en'
  const t = dashboardTranslations[currentLang] || dashboardTranslations.ar
  const isRtl = currentLang === 'ar'

  const pathSegments = pathname.split('/').filter(Boolean)

  // دالة ذكية ومترجمة لجلب عنوان الـ Breadcrumb بناءً على لغة النظام الحالية
  const getSegmentTitle = (segment: string) => {
    // 1. إذا كان المقطع موجوداً كـ مفتاح ترجمة مباشر (مثل 'dashboard', 'projects', 'skills')
    if (segment in t) {
      const value = t[segment as keyof typeof t]
      if (typeof value === 'string') {
        return value
      }
      if (value && typeof value === 'object' && 'projectTitle' in value) {
        return (value as { projectTitle: string }).projectTitle
      }
    }
    
    // 2. إذا كان المقطع عبارة عن رقم (ID الخاص بمشروع أو عنصر معين)
    if (!isNaN(Number(segment))) {
      return `#${segment}`
    }

    // 3. القيمة الاحتياطية إذا لم توجد ترجمة مخصصة
    return segment.charAt(0).toUpperCase() + segment.slice(1)
  }

  return (
    <header className="h-16 border-b bg-card px-3 sm:px-6 flex items-center justify-between sticky top-0 z-20 w-full shrink-0">
      {/* القسم الأيسر: زر الهامبرغر ومسار التنقل المترجم */}
      <div className="flex items-center gap-2 sm:gap-3 min-w-0 flex-1">
        <div className="shrink-0 flex items-center">
          <Button 
            variant="ghost" 
            size="icon" 
            onClick={onOpenMobileSidebar}
            className="lg:hidden text-muted-foreground hover:text-foreground h-10 w-10 shrink-0 flex items-center justify-center rounded-lg"
            aria-label="Open Menu"
          >
            <Menu className="w-6 h-6 shrink-0" />
          </Button>
        </div>

        {/* مسار التنقل الديناميكي المترجم فوريّاً */}
        <nav className="hidden xs:flex md:flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm text-muted-foreground min-w-0 truncate">
          {pathSegments.map((segment, index) => {
            const href = `/${pathSegments.slice(0, index + 1).join('/')}`
            const isLast = index === pathSegments.length - 1
            const title = getSegmentTitle(segment) // استخدام الترجمة الحية

            return (
              <div key={href} className="flex items-center gap-1.5 sm:gap-2 min-w-0 truncate">
                {index > 0 && (
                  isRtl ? <ChevronLeft className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0" /> : <ChevronRight className="h-3.5 w-3.5 text-muted-foreground/60 shrink-0" />
                )}
                
                {isLast ? (
                  <span className="font-semibold text-foreground capitalize truncate">
                    {title}
                  </span>
                ) : (
                  <Link 
                    href={href} 
                    className="hover:text-foreground transition-colors capitalize truncate"
                  >
                    {title}
                  </Link>
                )}
              </div>
            )
          })}
        </nav>
      </div>

      {/* القسم الأيمن: أدوات التحكم (الموقع، اللغة، الثيم) */}
      <div className="flex items-center gap-2 sm:gap-3 shrink-0">
        <Link 
          href="/" 
          target="_blank"
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-border/60 bg-background hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
          title={currentLang === 'ar' ? "عرض الموقع الرئيسي" : "View Live Site"}
        >
          <span>{currentLang === 'ar' ? "الموقع" : "Site"}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </Link> 

        <AdminProfileDropdown />
        
        <LanguageSwitcher />
        <ThemeToogle />

        <span className="hidden md:inline-block text-xs sm:text-sm font-medium text-foreground px-2">
          {t.welcome}
        </span>
      </div>
    </header>
  )
}