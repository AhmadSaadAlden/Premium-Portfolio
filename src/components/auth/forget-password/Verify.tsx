'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { KeyRound, Loader2, ArrowLeft, ArrowRight } from 'lucide-react'

import { useAppSelector } from '@/store/hooks'
import { translations } from '@/data/translations'
import { cn } from '@/lib/utils'
import { verifyTokenSchema, VerifyTokenInput } from '@/lib/validations/auth'

import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { API_ENDPOINT } from '@/constants/apiEndpoint'

interface VerifyProps {
  email: string
  onSuccess: (token: string) => void
  onBack: () => void
}

export default function Verify({ email, onSuccess, onBack }: VerifyProps) {
  const language = useAppSelector((state) => state.language.language)
  const t = translations[language].auth
  const isRtl = language === 'ar'

  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const form = useForm<VerifyTokenInput>({
    resolver: zodResolver(verifyTokenSchema),
    defaultValues: { token: '' },
  })

  const onSubmit = async (data: VerifyTokenInput) => {
    setIsLoading(true)
    setError(null)

    try {
      const res = await fetch(API_ENDPOINT.AUTH.FORGET_PASSWORD.VERIFY, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, token: data.token }),
      })

      const result = await res.json()

      if (!res.ok) {
        throw new Error(result.error || result.message || 'رمز التحقق غير صحيح')
      }

      onSuccess(data.token)
    } catch (err: any) {
      setError(err.message)
    } finally {
      setIsLoading(false)
    }
  }

  const BackIcon = isRtl ? ArrowRight : ArrowLeft

  return (
    <div
      className={cn(
        'w-full max-w-md space-y-8 rounded-2xl border border-border/60',
        'bg-background/60 p-8 backdrop-blur-xl shadow-2xl',
        isRtl ? 'text-right' : 'text-left'
      )}
    >
      {/* Header */}
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-black tracking-tight text-foreground">
          {t.forgotPassword.verifyTitle} <span className="text-primary">{t.forgotPassword.verifySubtitle}</span>
        </h1>
        <p className="text-sm text-muted-foreground">{t.forgotPassword.verifyDescription}</p>
      </div>

      {/* Error Alert */}
      {error && (
        <div className="p-3 rounded-xl bg-destructive/10 border border-destructive/20 text-destructive text-sm text-center font-medium">
          {error}
        </div>
      )}

      {/* Form */}
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <FormField
            control={form.control}
            name="token"
            render={({ field }) => (
              <FormItem className="space-y-2">
                <FormLabel className="text-xs font-semibold text-foreground/80">
                  {t.forgotPassword.tokenLabel}
                </FormLabel>
                <div className="relative">
                  <KeyRound
                    className={cn(
                      'absolute top-2.5 z-10 w-4 h-4 text-muted-foreground',
                      isRtl ? 'right-3.5' : 'left-3.5'
                    )}
                  />
                  <FormControl>
                    <Input
                      type="text"
                      maxLength={6}
                      placeholder={t.forgotPassword.tokenPlaceholder}
                      {...field}
                      className={cn(
                        'w-full rounded-xl border-border/60 bg-muted/20 py-3 text-sm text-foreground tracking-widest text-center font-bold',
                        isRtl ? 'pr-10 pl-4' : 'pl-10 pr-4',
                        'focus-visible:ring-2 focus-visible:ring-primary/20 transition-all'
                      )}
                    />
                  </FormControl>
                </div>
                <FormMessage className="text-xs text-destructive font-medium" />
              </FormItem>
            )}
          />

          <Button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-xl py-3 text-sm font-bold shadow-lg shadow-primary/20 cursor-pointer transition-all duration-300"
          >
            {isLoading ? (
              <>
                {t.forgotPassword.verifying}
                <Loader2 className="w-4 h-4 animate-spin ms-2" />
              </>
            ) : (
              t.forgotPassword.verifyButton
            )}
          </Button>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={onBack}
              className="inline-flex items-center gap-2 text-xs font-semibold text-muted-foreground hover:text-primary transition-colors cursor-pointer"
            >
              <BackIcon className="w-3.5 h-3.5" />
              {t.forgotPassword.changeEmail}
            </button>
          </div>
        </form>
      </Form>
    </div>
  )
}