'use client'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form"
import { dashboardTranslations } from "@/data/dashboard-translations"
import { createProfileSchema, ProfileFormValues } from "@/lib/validations/profile.schema"
import { useAppSelector } from "@/store/hooks"
import { CheckCircle2, Loader2, Mail } from "lucide-react"
import { useForm } from "react-hook-form"
import { getProfileFields } from "./profile.config"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { useEffect, useState } from "react"
import { zodResolver } from "@hookform/resolvers/zod"
import { API_ENDPOINT } from "@/constants/apiEndpoint"

const ProfileInfoCard = () => {
  const currentLang = useAppSelector((state) => state.language.language || 'ar') as 'ar' | 'en'
  const t = dashboardTranslations[currentLang]?.profile?.aboutMe || dashboardTranslations.ar.profile.aboutMe
  const [isLoading, setIsLoading] = useState(false)
  const [isFetching, setIsFetching] = useState(true)
  const [successMessage, setSuccessMessage] = useState(false)
  const profileSchema = createProfileSchema(currentLang)
  
  const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    defaultValues : {
      email : '',
      recoveryEmail : '',
    }
  })

  // - جلب بيانات المستخدم 
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        setIsFetching(true)
        const response = await fetch(API_ENDPOINT.AUTH.ME, {
          method : "GET",
          headers : {
            'Content-Type' : 'application/json',
          },
          credentials : 'include'
        })

        if (!response.ok) throw new Error ('Field to fetch user data')
        const result = await response.json()
        const adminData = result.data || result
        // تعبئة حقول تبقائيا في البيانات القادمة باستخدام form.reset
        form.reset({
          email : adminData.email || '',
          recoveryEmail : adminData.recoveryEmail || ''
        })
      } catch (error) {
        console.log("Error Fetching Profile:", error)
      } finally {
        setIsFetching(false)
      }
    }
    fetchUserData()
  }, [form])

  const profileFields = getProfileFields()

  const onSubmit = async (data : ProfileFormValues) => {
    setIsLoading(true)
    setSuccessMessage(false)
    try {
      const response = await fetch(API_ENDPOINT.AUTH.UPDATE_PROFILE, {
        method : 'PUT',
        headers : {
          'Content-Type' : 'application/json',
        },
        credentials : 'include',
        body : JSON.stringify(data)
      })
      if (!response.ok) throw new Error('Error to update profile')
      setSuccessMessage(true)
    } catch (error) {
      console.log(error)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Card className="border border-border/60 bg-card shadow-sm">
      <CardHeader className="p-6">
        <CardTitle className="text-lg font-bold flex items-center gap-2">
          <Mail />
          <span>{t.title}</span>
        </CardTitle>
        <CardDescription>{t.description}</CardDescription>
      </CardHeader>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
          {
            isFetching
            ?
              (
                // مؤشر تحميل ريثما تأتي البيانات من الـ ME AP
                <div className="flex items-center justify-center py-6 text-muted-foreground gap-2">
                  <Loader2 className="h-5 w-5 animate-spin text-primary" />
                  <span className="text-xs"> {currentLang === 'ar' ? "جار تحميل البيانات..." : "Loading Data..."}</span>
                </div>
              )
            :
              (
                <>
                  <CardContent className="p-6 pt-0 space-y-4">
                    {profileFields.map((fieldConfig) => {
                      const IconComponents = fieldConfig.icon
                      const labelText = t[fieldConfig.labelKey]
                      const placeholderText = t[fieldConfig.placeholderKey]
                      const hintText = fieldConfig.hintKey ? t[fieldConfig.hintKey] : undefined
                      const reqired = fieldConfig.required ? fieldConfig.required : undefined
                      return (
                        <FormField 
                          key={fieldConfig.name}
                          control={form.control}
                          name={fieldConfig.name}
                          render={({field}) => (
                            <FormItem className="space-y-2">
                              <FormLabel
                                className="text-xs font-semibold flex items-center gap-1.5 text-foreground"
                              >
                                <IconComponents className="h-3.5 w-3.5 text-primary shrink-0" />
                                <span>{labelText}</span>
                              </FormLabel>
                              <FormControl>
                                <Input 
                                  type={fieldConfig.type}
                                  placeholder={placeholderText}
                                  required={reqired}
                                  {...field}
                                  className="bg-background border-border/60 focus-visible:ring-primary/20"
                                />
                              </FormControl>
                              {
                                hintText &&
                                  <FormDescription
                                    className="text-[11px] text-muted-foreground leading-tight"
                                  >
                                    {hintText}
                                  </FormDescription>
                              }
                              <FormMessage className="text-xs"/>
                            </FormItem>
                          )}
                        />
                      )
                    })}

                    {successMessage && (
                      <div className="flex items-center gap-2 text-xs font-medium text-emerald-500 bg-emerald-500/10 p-3 rounded-lg border border-emerald-500/20">
                        <CheckCircle2 className="h-4 w-4 shrink-0" />
                        <span>{currentLang === 'ar' ? 'تم تحديث البيانات بنجاح!' : 'Profile updated successfully!'}</span>
                      </div>
                    )}
                  </CardContent>
                </>
              )
          }
          <CardFooter className="p-6 pt-0 flex justify-end">
            <Button type="submit" disabled={isLoading} className="gap-2">
              {isLoading && <Loader2 className="w-4 h-4 animate-spin"/>}
              <span>{t.btnSaveChange}</span>
            </Button>
          </CardFooter>
        </form>
      </Form>
    </Card>
  )
}

export default ProfileInfoCard