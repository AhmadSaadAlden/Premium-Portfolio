import { Cpu, FolderGit2, LayoutDashboard, LogOut, LucideIcon } from "lucide-react";

//ملف إعدادات وبيانات القائمة الجانبية (Config)
export interface NavItemConfig {
    id : string
    href : string
    icon : LucideIcon
    translationKey : 'overview' | 'projects' | 'skills' | 'logout'
}

export const DASHBOARD_NAV_ITEMS : NavItemConfig[] = [
    {
        id : 'overview',
        href : '/dashboard',
        icon : LayoutDashboard,
        translationKey : 'overview',
    },
    {
        id : 'projects',
        href : '/dashboard/projects',
        icon : FolderGit2,
        translationKey : 'projects',
    },
    {
        id : 'skills',
        href : '/dashboard/skills',
        icon : Cpu,
        translationKey : 'skills',
    },
]

export const LOGOUT_NAV_ITEM : NavItemConfig = {
    id: 'logout',
    href: '/login',
    icon: LogOut,
    translationKey: 'logout',
}