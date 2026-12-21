"use client"

import { useEffect, useState } from "react"
import { API_ENDPOINT } from "@/constants/apiEndpoint"
import { dashboardTranslations } from "@/data/dashboard-translations"
import { useAppSelector } from "@/store/hooks"
import { FolderGit2, Wrench, Loader2 } from "lucide-react"

export default function DashboardOverviewPage() {
  const currentLang = useAppSelector((state) => state.language.language || 'ar') as 'ar' | 'en'
  const t = dashboardTranslations[currentLang] || dashboardTranslations.ar

  const [stats, setStats] = useState({
    projectsCount: 0,
    skillsCount: 0,
  })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    async function fetchOverviewData() {
      try {
        setLoading(true)
        setError(null)

        // جلب المشاريع والمهارات من الـ API الحقيقي مع تمرير الـ Cookies
        const [projectsRes, skillsRes] = await Promise.all([
          fetch(API_ENDPOINT.PROJECTS.BASE, { credentials: "include" }),
          fetch(API_ENDPOINT.SKILLS.BASE, { credentials: "include" }),
        ])

        const projectsData = projectsRes.ok ? await projectsRes.json() : null
        const skillsData = skillsRes.ok ? await skillsRes.json() : null

        // طباعة البيانات في الـ Console لمعاينة الهيكلية بدقة
        console.log("Projects API Response:", projectsData)
        console.log("Skills API Response:", skillsData)

        // استخراج الأعداد بناءً على الاحتمالات الممكنة لهيكلية الـ Backend
        let pCount = 0
        if (projectsData) {
          if (Array.isArray(projectsData)) {
            pCount = projectsData.length
          } else if (Array.isArray(projectsData.data)) {
            pCount = projectsData.data.length
          } else if (typeof projectsData.count === 'number') {
            pCount = projectsData.count
          }
        }

        let sCount = 0
        if (skillsData) {
          if (Array.isArray(skillsData)) {
            sCount = skillsData.length
          } else if (Array.isArray(skillsData.data)) {
            sCount = skillsData.data.length
          } else if (typeof skillsData.count === 'number') {
            sCount = skillsData.count
          }
        }

        setStats({
          projectsCount: pCount,
          skillsCount: sCount,
        })
      } catch (err: any) {
        console.error("Failed to fetch overview stats:", err)
        setError(err.message || "حدث خطأ أثناء جلب البيانات")
      } finally {
        setLoading(false)
      }
    }

    fetchOverviewData()
  }, [])

  return (
    <div className="space-y-8">
      {/* رأس الصفحة */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{t.overviewTitle}</h1>
        <p className="text-muted-foreground mt-1">
          {t.overviewDescription}
        </p>
      </div>

      {/* رسالة خطأ إن وجدت */}
      {error && (
        <div className="p-4 rounded-lg bg-destructive/10 text-destructive text-sm">
          {error}
        </div>
      )}

      {/* بطاقات الإحصائيات الحية */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {/* بطاقة المشاريع */}
        <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{t.overviewOneCardTitle}</p>
            {loading ? (
              <Loader2 className="h-6 w-6 animate-spin text-primary mt-2" />
            ) : (
              <p className="text-3xl font-bold mt-2">{stats.projectsCount}</p>
            )}
          </div>
          <div className="p-3 bg-primary/10 text-primary rounded-xl">
            <FolderGit2 className="h-6 w-6" />
          </div>
        </div>

        {/* بطاقة المهارات */}
        <div className="p-6 rounded-xl border bg-card text-card-foreground shadow-sm flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{t.overviewTwoCardTitle}</p>
            {loading ? (
              <Loader2 className="h-6 w-6 animate-spin text-primary mt-2" />
            ) : (
              <p className="text-3xl font-bold mt-2">{stats.skillsCount}</p>
            )}
          </div>
          <div className="p-3 bg-primary/10 text-primary rounded-xl">
            <Wrench className="h-6 w-6" />
          </div>
        </div>
      </div>
    </div>
  )
}