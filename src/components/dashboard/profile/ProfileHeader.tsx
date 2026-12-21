'use client'
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardHeader } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { dashboardTranslations } from "@/data/dashboard-translations";
import { cn } from "@/lib/utils";
import { useAppSelector } from "@/store/hooks";
import { Calendar, Mail, ShieldCheck, UserCheck } from "lucide-react";

export default function ProfileHeader() {
    const { user } = useAppSelector((state) => state.auth)
    const currentLang = useAppSelector((state) => state.language.language || 'ar') as 'ar' | 'en'
    const t = dashboardTranslations[currentLang].profile || dashboardTranslations.ar 
    const userCreatedAt = (user as any)?.createdAt

    return (
        <Card className="border border-border/60 bg-card">
            <CardHeader className="p-6">
                <div className="flex flex-col md:flex-row justify-between md:items-center gap-6">
                    {/* معلومات الأدمن وأيقونة الـ Avatar من shadcn/ui */}
                    <div className="flex items-center gap-4">
                        <Avatar className="h-16 w-16 sm:h-20 sm:w-20 rounded-xl border border-border bg-muted">
                            <AvatarFallback className="rounded-xl bg-primary/10 text-primary">
                                <UserCheck  className="h-8 w-8 sm:h-10 sm:w-10"/>
                            </AvatarFallback>
                        </Avatar>
                        <div
                            className="space-y-1"
                        >
                            <div className="flex items-center gap-2">
                                <Badge 
                                    variant={"secondary"}
                                    className={cn(
                                        "gap-1 text-xs font-semibold text-primary bg-primary/10",
                                        "hover:bg-primary/10 border-primary/20"
                                    )}
                                >
                                    <ShieldCheck className="w-3.5 h-3.5 "/>
                                    <span>{t.accountType}</span>
                                </Badge>
                            </div>
                            <h1 className="text-xl sm:text-2xl text-muted-foreground font-bold">
                                {user?.email ? user.email.split('@')[0] : '---'}
                            </h1>
                            <p className="text-xs sm:text-sm text-muted-foreground flex items-center gap-1.5">
                                <Mail className="w-3.5 h-3.5 "/>
                                <span className="truncate">{user?.email || '---'}</span>
                            </p>
                        </div>
                    </div>

                    <Separator className="md:hidden" />

                    {/* تفاصيل الإنشاء باستخدام شارات الـ Badge والتنسيق القياسي */}
                    <div>
                        <div className="flex flex-row md:flex-col items-center md:items-end justify-between gap-2 text-xs text-muted-foreground">
                            <div className="flex items-center gap-1.5">
                                <Calendar className="h-3.5 w-3.5 text-primary" />
                                <span>{t.createdAtLabel}:</span>
                            </div>
                            <Badge 
                                variant="outline" 
                                className="font-mono text-xs text-foreground px-2.5 py-1"
                            >
                                {userCreatedAt ? new Date(userCreatedAt).toLocaleDateString() : '---'}
                            </Badge>
                        </div>
                    </div>
                </div>
            </CardHeader>
        </Card>
    )
}