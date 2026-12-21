import { dashboardTranslations } from "@/data/dashboard-translations"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { fetchAuthMe, logoutUser } from "@/store/slices/authSlice"
import { useEffect } from "react"
import { DropdownMenu, DropdownMenuContent, DropdownMenuGroup, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "../ui/dropdown-menu"
import { Button } from "../ui/button"
import { cn } from "@/lib/utils"
import { Calendar, Loader2, LogOut, Mail, Settings, ShieldCheck, User } from "lucide-react"
import { useRouter } from "next/navigation"

export default function AdminProfileDropdown () {
    const dispatch = useAppDispatch()
    const router = useRouter()
    const {user, isLoading} = useAppSelector((state) => state.auth)
    const currentLang = useAppSelector((state) => state.language.language || 'ar') as 'ar' | 'en'
    const t = dashboardTranslations[currentLang].profile || dashboardTranslations.ar

    useEffect(() => {
        if (!user) {
            dispatch(fetchAuthMe())
        }
    }, [dispatch, user])
    
    const handleLogout = async () => {
        await dispatch(logoutUser())
        router.push('/login')
    }
    return (
        <DropdownMenu>
            <DropdownMenuTrigger>
                <div
                    role="button"
                    tabIndex={0}
                    className={cn(
                        "relative h-10 w-10 rounded-full border border-border/60", 
                        "bg-background backdrop-blur-xl",
                        "flex items-center justify-center",
                        "hover:bg-primary/10 hover:border-primary/40",
                        "cursor-pointer shadow-sm transition-all duration-300"
                    )}
                    aria-label="Admin Profile Menu"
                >
                    {
                        isLoading && !user
                        ?
                            (
                                <Loader2 className="w-4 h-4  animate-spin text-primary" />
                            )
                        :
                            (
                                <User className=" text-2xl text-foreground" />
                            )
                    }
                </div>
            </DropdownMenuTrigger>
            <DropdownMenuContent className={"w-75 h-60 mt-3"}>
                <DropdownMenuGroup>
                    <DropdownMenuLabel className={"p-3 font-normal"}>
                        <div className="flex flex-col space-y-3">
                            <div
                                className={cn(
                                    "flex items-center gap-1.5 text-xs font-semibold text-primary"
                                )}
                            >
                                <ShieldCheck className="w-4 h-4" />
                                <span>{t.accountType}</span>
                            </div>
                            <div
                                className={cn(
                                    "flex items-center gap-1.5 text-xs font-bold text-foreground truncate pt-1"
                                )}
                            >
                                <Mail className="w-4 h-4 text-muted-foreground shrink-0" />
                                <span>{user?.email || (currentLang === 'ar' ? 'جار التحميل...' : 'Loading')}</span>
                            </div>
                        </div>
                    </DropdownMenuLabel>
                </DropdownMenuGroup>

                <DropdownMenuSeparator className={"bg-border/40 my-1"} />
                
                <DropdownMenuGroup>
                    <div className="px-3 py-2 text-xs text-muted-foreground space-y-1">
                        <div className="flex items-center gap-1.5">
                            <Calendar className="w-3.5 h-3.5 text-muted-foreground" />
                            <span>{t.createdAtLabel}:</span>
                        </div>
                        <p className="font-mono text-foreground font-medium pl-5">
                            {user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '---'}
                        </p>
                    </div>
                </DropdownMenuGroup>

                <DropdownMenuSeparator className="bg-border/40 my-1" />

                {/* زر الانتقال لصفحة الملف الشخصي المستقلة */}
                <DropdownMenuGroup>
                    <DropdownMenuItem
                        onClick={() => router.push('/dashboard/profile')}
                        className="flex items-center gap-2 rounded-xl cursor-pointer p-2.5 font-medium transition-colors"
                    >
                        <Settings className="w-4 h-4 text-muted-foreground" />
                        <span>{t.title}</span>
                        
                    </DropdownMenuItem>
                </DropdownMenuGroup>

                <DropdownMenuSeparator className="bg-border/40 my-1" />
                <DropdownMenuGroup>
                    <DropdownMenuItem
                        onClick={handleLogout}
                        className="flex items-center gap-2 rounded-xl text-destructive focus:text-destructive focus:bg-destructive/10 cursor-pointer p-2.5 font-medium transition-colors"
                    >
                        <LogOut className="w-4 h-4" />
                        <span>{t.logout}</span>
                    </DropdownMenuItem>
                </DropdownMenuGroup>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
