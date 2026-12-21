'use client'

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useAppSelector } from "@/store/hooks"
import { dashboardTranslations } from "@/data/dashboard-translations"
import { API_ENDPOINT } from "@/constants/apiEndpoint"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { Lock, Loader2, CheckCircle2 } from "lucide-react"
import { getPasswordFields } from "./password.config"
import { createPasswordSchema, PasswordFormValues } from "@/lib/validations/profile.schema"

const PasswordChangeCard = () => {
    const currentLang = useAppSelector((state) => state.language.language || 'ar') as 'ar' | 'en'
    
    // استدعاء مفاتيح الترجمة الخاصة بتغيير كلمة المرور
    const tPass = dashboardTranslations[currentLang]?.profile?.security || dashboardTranslations.ar.profile.security

    const [isLoading, setIsLoading] = useState(false)
    const [successMessage, setSuccessMessage] = useState(false)
    const [serverError, setServerError] = useState<string | null>(null)

    const passwordSchema = createPasswordSchema(currentLang)

    const form = useForm<PasswordFormValues>({
        resolver: zodResolver(passwordSchema),
        defaultValues: {
            currentPassword: '',
            newPassword: '',
            confirmPassword: '',
        }
    })

    const passwordFields = getPasswordFields()

    const onSubmit = async (data: PasswordFormValues) => {
        setIsLoading(true)
        setSuccessMessage(false)
        setServerError(null)

        try {
            const response = await fetch(API_ENDPOINT.AUTH.UPDATE_PASSWORD, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                credentials: 'include',
                body: JSON.stringify({
                    currentPassword: data.currentPassword,
                    newPassword: data.newPassword,
                }),
            })

            const result = await response.json()

            if (!response.ok) {
                throw new Error(result.error || 'Failed to update password')
            }

            setSuccessMessage(true)
            form.reset() 
        } catch (error: any) {
            console.error("Error updating password:", error)
            setServerError(error.message || 'حدث خطأ ما')
        } finally {
            setIsLoading(false)
        }
    }

    return (
        <Card className="border border-border/60 bg-card shadow-sm">
            <CardHeader className="p-6">
                <CardTitle className="text-lg font-bold flex items-center gap-2">
                    <Lock className="h-5 w-5 text-primary" />
                    <span>{tPass.title}</span>
                </CardTitle>
                <CardDescription>{tPass.description}</CardDescription>
            </CardHeader>

            <Form {...form}>
                <form onSubmit={form.handleSubmit(onSubmit)}>
                    <CardContent className="p-6 pt-0 space-y-4">
                        {passwordFields.map((fieldConfig) => {
                            const IconComponent = fieldConfig.icon
                            const labelText = tPass[fieldConfig.labelKey]
                            const placeholderText = tPass[fieldConfig.placeholderKey]

                            return (
                                <FormField
                                    key={fieldConfig.name}
                                    control={form.control}
                                    name={fieldConfig.name}
                                    render={({ field }) => (
                                        <FormItem className="space-y-2">
                                            <FormLabel className="text-xs font-semibold flex items-center gap-1.5 text-foreground">
                                                <IconComponent className="h-3.5 w-3.5 text-primary shrink-0" />
                                                <span>{labelText}</span>
                                            </FormLabel>
                                            <FormControl>
                                                <Input
                                                    type={fieldConfig.type}
                                                    placeholder={placeholderText}
                                                    className="bg-background border-border/60 focus-visible:ring-primary/20"
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage className="text-xs" />
                                        </FormItem>
                                    )}
                                />
                            )
                        })}

                        {successMessage && (
                            <div className="flex items-center gap-2 text-xs font-medium text-emerald-500 bg-emerald-500/10 p-3 rounded-lg border border-emerald-500/20">
                                <CheckCircle2 className="h-4 w-4 shrink-0" />
                                <span>{tPass.successMessage}</span>
                            </div>
                        )}

                        {serverError && (
                            <div className="flex items-center gap-2 text-xs font-medium text-destructive bg-destructive/10 p-3 rounded-lg border border-destructive/20">
                                <span>{serverError}</span>
                            </div>
                        )}
                    </CardContent>

                    <CardFooter className="p-6 pt-0 flex justify-end">
                        <Button type="submit" disabled={isLoading} className="gap-2">
                            {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                            <span>{tPass.btnUpdatePassword}</span>
                        </Button>
                    </CardFooter>
                </form>
            </Form>
        </Card>
    )
}

export default PasswordChangeCard