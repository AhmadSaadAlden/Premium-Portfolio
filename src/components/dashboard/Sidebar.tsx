"use client"

import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { DASHBOARD_NAV_ITEMS, LOGOUT_NAV_ITEM } from "@/config/dashboard-nav"
import { dashboardTranslations } from "@/data/dashboard-translations"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { logoutUser } from "@/store/slices/authSlice"

// إضافة interface لاستقبال دالة الإغلاق على الجوال
interface SidebarProps {
  onItemClick?: () => void
}

export function Sidebar({ onItemClick }: SidebarProps) {
  const pathname = usePathname()
  const currentLang = useAppSelector((state) => state.language.language || 'ar') as 'ar' | 'en'
  const dispatch = useAppDispatch()
  const router = useRouter()
  const t = dashboardTranslations[currentLang] || dashboardTranslations.ar

  const handleLogout = async () => {
    await dispatch(logoutUser())
    router.push('/login')
  }
  
  return (
    <div className="flex flex-col h-full bg-card text-card-foreground px-4 py-6">
      {/* الشعار وعنوان لوحة التحكم */}
      <div className="flex items-center gap-2 px-2 mb-8">
        <div className="h-8 w-8 rounded-lg bg-primary flex items-center justify-center text-primary-foreground font-bold">
          A
        </div>
        <div className="flex flex-col">
          <span className="text-sm font-semibold tracking-tight">{t.dashboard}</span>
          <span className="text-xs text-muted-foreground">{t.welcome}</span>
        </div>
      </div>

      {/* عناصر القائمة مع الترجمة الديناميكية المتغيرة */}
      <nav className="flex-1 space-y-1.5">
        {DASHBOARD_NAV_ITEMS.map((item) => {
          const IconComponent = item.icon
          const isActive = pathname === item.href

          return (
            <Link
              key={item.id}
              href={item.href}
              onClick={onItemClick} // إغلاق القائمة عند النقر على أي رابط في الجوال
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group ${
                isActive
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground"
              }`}
            >
              <IconComponent className={`h-4 w-4 transition-transform group-hover:scale-110 ${
                isActive ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground"
              }`} />
              <span>{t[item.translationKey]}</span>
            </Link>
          )
        })}
      </nav>

      {/* زر تسجيل الخروج في الأسفل */}
      <div className="pt-4 border-t mt-auto">
        <button
          onClick={async () => {
            await handleLogout()
            if (onItemClick) onItemClick()
          }}
          className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-destructive hover:bg-destructive/10 transition-all duration-200 group text-start"
        >
          <LOGOUT_NAV_ITEM.icon className="h-4 w-4 transition-transform group-hover:scale-110" />
          <span>{t[LOGOUT_NAV_ITEM.translationKey]}</span>
        </button>
      </div>
    </div>
  )
}