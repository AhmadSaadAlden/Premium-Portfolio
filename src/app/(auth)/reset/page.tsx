'use client'

import { useState } from 'react'
import Request from '@/components/auth/forget-password/Request'
import Verify from '@/components/auth/forget-password/Verify'
import Reset from '@/components/auth/forget-password/Reset'

export default function ForgotPasswordPage() {
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [email, setEmail] = useState('')
  const [token, setToken] = useState('')

  const handleRequestSuccess = (userEmail: string) => {
    setEmail(userEmail)
    setStep(2)
  }

  const handleVerifySuccess = (userToken: string) => {
    setToken(userToken)
    setStep(3)
  }

  return (
    <div className="flex min-h-screen items-center justify-center p-4">
      {step === 1 && <Request onSuccess={handleRequestSuccess} />}
      {step === 2 && (
        <Verify
          email={email}
          onSuccess={handleVerifySuccess}
          onBack={() => setStep(1)}
        />
      )}
      {step === 3 && <Reset email={email} token={token} />}
    </div>
  )
}