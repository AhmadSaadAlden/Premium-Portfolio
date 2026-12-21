"use client"

import React, { useState } from "react"
import { Header } from "@/components/dashboard/Header"
import { Sidebar } from "@/components/dashboard/Sidebar"

interface DashboardLayoutProps {
  children: React.ReactNode
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  // حالة للتحكم بإظهار أو إغلاق الـ Sidebar على الشاشات الصغيرة (الجوال)
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen bg-background overflow-hidden relative">
      {/* 1. القائمة الجانبية للشاشات الكبيرة (تظل ثابتة) */}
      <aside className="hidden lg:block w-64 flex-shrink-0 h-screen sticky top-0 border-l bg-card z-30">
        <Sidebar />
      </aside>

      {/* القائمة الجانبية للشاشات الصغيرة (تفتح كـ Drawer عائم فوق المحتوى) */}
      {isMobileSidebarOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          {/* خلفية معتمة للإغلاق عند النقر خارج القائمة */}
          <div 
            className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={() => setIsMobileSidebarOpen(false)}
          />
          {/* حاوية القائمة الجانبية */}
          <aside className="relative w-64 h-full bg-card border-l z-50 shadow-2xl flex flex-col">
            <Sidebar onItemClick={() => setIsMobileSidebarOpen(false)} />
          </aside>
        </div>
      )}

      {/* 2. منطقة المحتوى الرئيسي والـ Header */}
      <div className="flex flex-col flex-1 h-screen overflow-hidden w-full">
        {/* تمرير دالة الفتح للـ Header */}
        <Header onOpenMobileSidebar={() => setIsMobileSidebarOpen(true)} />
        
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8 bg-muted/10 w-full">
          <div className="max-w-7xl mx-auto w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}