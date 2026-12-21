"use client"

import React, { useState, useRef } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { UploadCloud, Loader2, RefreshCw } from "lucide-react"
import { API_ENDPOINT } from "@/constants/apiEndpoint"

interface ImageUploadProps {
  value: string
  onChange: (url: string) => void
  label?: string
}

export default function ImageUpload({ value, onChange, label = "صورة المشروع" }: ImageUploadProps) {
  const [isUploading, setIsUploading] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const formData = new FormData()
    formData.append("file", file)

    try {
      setIsUploading(true)
      const response = await fetch(API_ENDPOINT.UPLOAD, {
        method: "POST",
        body: formData,
      })

      const data = await response.json()

      if (data.success) {
        onChange(data.url)
      } else {
        alert(data.error || "فشل رفع الصورة")
      }
    } catch (error) {
      console.error("Error uploading image:", error)
      alert("حدث خطأ أثناء الاتصال بالسيرفر")
    } finally {
      setIsUploading(false)
    }
  }

  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-foreground">{label}</label>

      {/* حقل ملف مخفي */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        accept="image/*"
        className="hidden"
      />

      {/* منطقة الرفع والمعاينة المصممة بـ shadcn/ui */}
      <div className="border-2 border-dashed border-border rounded-xl p-4 flex flex-col items-center justify-center bg-card/50 hover:border-primary/50 transition-all min-h-[180px] relative group">
        {value ? (
          <div className="relative w-full h-44 rounded-lg overflow-hidden border border-border">
            <Image 
              src={value} 
              alt="Uploaded Preview" 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-background/60 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity gap-2 backdrop-blur-xs">
              <Button
                type="button"
                variant="secondary"
                size="sm"
                onClick={() => fileInputRef.current?.click()}
                className="gap-2 shadow-md"
              >
                <RefreshCw className="w-4 h-4" />
                تغيير الصورة
              </Button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center text-center w-full h-full py-4">
            {isUploading ? (
              <div className="flex flex-col items-center gap-2 text-sm text-primary">
                <Loader2 className="w-6 h-6 animate-spin" />
                <span>جاري رفع الصورة للسيرفر...</span>
              </div>
            ) : (
              <div className="flex flex-col items-center">
                <div className="p-3 rounded-full bg-primary/10 text-primary mb-3">
                  <UploadCloud className="w-6 h-6" />
                </div>
                <p className="text-sm font-medium text-foreground mb-1">
                  اسحب وأفلت الصورة هنا، أو اضغط للاختيار
                </p>
                <p className="text-xs text-muted-foreground mb-4">
                  PNG, JPG, WEBP (بحد أقصى مسموح)
                </p>
                <Button 
                  type="button" 
                  variant="outline" 
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                >
                  استعراض الملفات
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}