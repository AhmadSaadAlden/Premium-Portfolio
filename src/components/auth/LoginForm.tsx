'use client'
import { useForm } from "react-hook-form"
import { translations } from "@/data/translations"
import { cn } from "@/lib/utils"
import { useAppDispatch, useAppSelector } from "@/store/hooks"
import { Loader2 } from "lucide-react"
import { Input } from "../ui/input"
import { Button } from "../ui/button"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "../ui/form"
import { getLoginFields } from "./login.config"
import { LoginInput, loginSchema } from "@/lib/validations/auth"
import { clearError, loginUser } from "@/store/slices/authSlice"
import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"

export default function LoginForm() {
    const dispatch = useAppDispatch()
    const router = useRouter()
    const language = useAppSelector((state) => state.language.language)
    const t = translations[language].auth
    const isRtl = language === "ar"
    const {error, isLoading, isAuthenticated} = useAppSelector((state) => state.auth)
    const form = useForm<LoginInput>({
        resolver : zodResolver(loginSchema),
        defaultValues : {
            email : "",
            password : "",
        },
    })
    const fields = getLoginFields()

    // التوجيه عند النجاح
    useEffect(() => {
        if (isAuthenticated) {
            router.push("/dashboard")
        }
    }, [isAuthenticated, router])

    // مسح الأخطاء
    useEffect(() => {
        dispatch(clearError())
    }, [dispatch])

    const onSubmit = (data : LoginInput) => {
        dispatch(loginUser(data))
    }
    return (
        <div
            className={cn(
                "w-full max-w-md space-y-8 rounded-2xl border border-border/60",
                "bg-background/60 p-8 backdrop-blur-xl shadow-2xl",
                isRtl ? "text-right" : "text-left"
            )}
        >
            {/**--------------Header---------------- */}
            <div className="text-center apace-y-2">
                <h1 className="text-3xl font-black tracking-tight text-foreground">
                    {t.loginTitle} <span className="text-primary">{t.loginSubtitle}</span>
                </h1>
                <p className="text-sm text-muted-foreground">
                    {t.loginDescription}
                </p>
            </div>

            {/* Error Alert */}
            {error && (
                <div
                    className={cn(
                        "p-3 rounded-xl bg-destructive/10 border border-destructive/20",
                        "text-destructive text-sm text-center font-medium"
                    )}
                >
                    {error}
                </div>
            )}

            {/* Form Provider from Shadcn */}
            <Form {...form}>
                <form   
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6"
                >
                    {fields.map((filedConfig) => {
                        const IconComponents = filedConfig.icon
                        const isEmail = filedConfig.name === 'email'
                        const label = isEmail ? t.emailLabel : t.passwordLabel
                        const placeholder = isEmail ? t.emailPlaceholder : t.passwordPlaceholder

                        return (
                            <FormField 
                                key={filedConfig.name}
                                control={form.control}
                                name={filedConfig.name}
                                render={({ field }) => (
                                    <FormItem className="space-y-2">
                                        <FormLabel className="text-xs font-semibold text-foreground/80">
                                            {label}
                                        </FormLabel>
                                        <div className="relative">
                                            <IconComponents className={cn(
                                                "absolute top-2.5 z-10 w-4 h-4 text-muted-foreground",
                                                 isRtl ? "right-3.5" : "left-3.5")}
                                            />
                                            <FormControl>
                                                <Input 
                                                    type={filedConfig.type}
                                                    placeholder={placeholder}
                                                    {...field}
                                                    className={cn(
                                                        "w-full rounded-xl border-border/60 bg-muted/20 py-3 text-sm text-foreground",
                                                        isRtl ? "pr-10 pl-4" : "pl-10 pr-4",
                                                        "focus-visible:ring-2 focus-visible:ring-primary/20 transition-all"
                                                    )}
                                                />
                                            </FormControl>
                                        </div>
                                        <FormMessage className="text-xs text-destructive font-medium" />
                                    </FormItem>
                                )}
                            />
                        )
                    })}

                    {/* Submit Button */}
                    <div className="space-y-1">
                        <Button
                            type="submit"
                            disabled = {isLoading}
                            className={cn(
                                "w-full rounded-xl py-3 text-sm font-bold shadow-lg shadow-primary/20 cursor-pointer",
                                "transition-all duration-300"
                            )}
                        >
                            {
                                isLoading 
                                    ? 
                                        (
                                            <>
                                                {t.loadingButton}
                                                <Loader2 className="w-4 h-4 animate-spin ms-2" />
                                            </>
                                        )
                                    :
                                        (
                                            t.submitButton
                                        )    
                            }
                        </Button>
                        <Link 
                            href={"/reset"}
                            className="text-blue-500 underline text-sm pl-1"
                        >
                            {t.resetPassword}
                        </Link>
                    </div>
                </form>
            </Form>
        </div>
    )
}