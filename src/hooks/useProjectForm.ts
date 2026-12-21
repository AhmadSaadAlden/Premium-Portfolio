'use client'
import { API_ENDPOINT } from "@/constants/apiEndpoint"
import { Project } from "@/types/project"
import { ChangeEvent, FormEvent, KeyboardEvent, useEffect, useRef, useState } from "react"

interface UseProjectFormProps {
  initialProject?: Project | null
  //isOpen: boolean
  onSuccess: () => void
}

function parseInitialTags(rawTags: unknown): string[] {
  if (Array.isArray(rawTags)) {
    return rawTags.map((t) => String(t).trim()).filter(Boolean)
  }
  if (typeof rawTags === "string") {
    try {
      const parsed = JSON.parse(rawTags)
      if (Array.isArray(parsed)) {
        return parsed.map((t) => String(t).trim()).filter(Boolean)
      }
    } catch {
      return rawTags
        .split(",")
        .map((t) => t.trim())
        .filter(Boolean)
    }
  }
  return []
}

export function useProjectForm ({initialProject, onSuccess}: UseProjectFormProps) {
  const isEditMode = Boolean(initialProject)

  // مرجع واحد للفورم لسحب القيم عبر خاصية name لكل input
  const formRef = useRef<HTMLFormElement>(null)
  // حالات UI الفورية
  const [imagePreview, setImagePreview] = useState<string | null>(() => initialProject?.image || null)
  const [isImageRemoved, setIsImageRemoved] = useState<boolean>(false)
  const [tags, setTags] = useState<string[]>(() => parseInitialTags(initialProject?.tags))
  const [tagInput, setTagInput] = useState<string>("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [error, setError] = useState<string | null>(null)

  //لتنظيف imagePreview عند unmount
  useEffect(() => {
    return () => {
      if (imagePreview && imagePreview.startsWith("blob:")) {
        URL.revokeObjectURL(imagePreview)
      }
    }
  }, [imagePreview])

  // معاينة الصورة محلياً فور اختيارها
  const handleImageChange = (e : ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return
    if (imagePreview) {
      URL.revokeObjectURL(imagePreview)
    }
    setImagePreview(URL.createObjectURL(file))
  }

  // إزالة الصورة المختارة وتصفير حقل الملف
  const clearImage = () => {
    if (imagePreview && imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview)
    }
      setImagePreview(null)
      setIsImageRemoved(true)

    if (formRef.current) {
      const fileInput = formRef.current.elements.namedItem("image") as HTMLInputElement | null
      if (fileInput) fileInput.value = ""
    }
  }

  // اضافة tags
  const addTag = (rawValue?: string) => {
    const candidate = (rawValue ?? tagInput).replace(/,/g, "").trim()
    if (!candidate) return

    const exists = tags.some(
      (existing) => existing.toLowerCase() === candidate.toLowerCase()
    )

    if (!exists) {
      setTags((prev) => [...prev, candidate])
    }
    setTagInput("")
  }

  // اولة tags من input
  const removeTag = (tagRemove: string) => {
    setTags((prev) => prev.filter((item) => item !== tagRemove))
  }


  // function لطريقة الكتابة داخل input مع قواعد الفاصلة بين كل عنصر
  const handleTagInputChange = (e : ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value.includes(",")) {
      const parts = value.split(",")
      parts.slice(0, -1).forEach((part) => {
        if (part.trim()) addTag(part)
      })
      setTagInput(parts[parts.length - 1] ?? "")
      return
    }
    setTagInput(value)
  }

  // function لطريقة الكتابة داخل العنصر مع قواعد enter , backspace
  const handleTagKeyDown = (e : KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault()
      e.stopPropagation()
      addTag()
    } else if (e.key === "Backspace" && !tagInput && tags.length > 0) {
      e.preventDefault()
      setTags((prev) => prev.slice(0, -1))
    }
  }

  // تصفير الفورم بالكامل
  const resetForm = () => {
    formRef.current?.reset()
    if (imagePreview && imagePreview.startsWith("blob:")) {
      URL.revokeObjectURL(imagePreview)
    }
    setImagePreview(null)
    setIsImageRemoved(false)
    setTags([])
    setTagInput("")
    setError(null)
  }

  // إرسال الفورم: 1) رفع الصورة إن وُجدت 2) إرسال بيانات المشروع POST
  const handleSubmit = async (e : FormEvent) => {
    e.preventDefault()
    if (!formRef.current) return
    setError(null)
    setIsSubmitting(true)

    try{
      const rawFormData = new FormData(formRef.current)
      const imageFile = rawFormData.get("image") as File | null
      let finalImageUrl: string | null = isEditMode
      ? isImageRemoved
        ? null
        : initialProject?.image || null
      : null

      // 1. رفع الصورة إلى /api/upload إذا اختار المستخدم ملفاً
      if (imageFile && imageFile.size > 0) {
        const uploadData = new FormData()
        uploadData.append("file", imageFile)

        const uploadRes = await fetch(API_ENDPOINT.UPLOAD, {
          method: "POST",
          body: uploadData,
          credentials: "include"
        })
        const uploadResult = await uploadRes.json()
        if (!uploadRes.ok || !uploadResult.success) {
          throw new Error(uploadResult.error || "فشل رفع الصورة")
        }
        finalImageUrl = uploadResult.url
      }

      const finalTags = [...tags]
      const pendingTag = tagInput.replace(/,/g, "").trim()
      if (pendingTag && !finalTags.some((item) => item.toLocaleLowerCase() === pendingTag.toLocaleLowerCase())) {
        finalTags.push(pendingTag)
      }

      // 2. تجهيز المصفوفة والبيانات الأساسية
      const payload = {
        title: (rawFormData.get("title") as string)?.trim(),
        description: (rawFormData.get("description") as string)?.trim(),
        image: finalImageUrl,
        tags: finalTags,
        liveUrl: (rawFormData.get("liveUrl") as string)?.trim() || null,
        githubUrl: (rawFormData.get("githubUrl") as string)?.trim() || null,
        featured: rawFormData.get("featured") === "on",
      }

      const endpoint = isEditMode
      ? API_ENDPOINT.PROJECTS.BY_ID(initialProject!.id)
      : API_ENDPOINT.PROJECTS.BASE

      // 3. حفظ المشروع الجديد في قاعدة البيانات
      const projectRes = await fetch(endpoint, {
        method: isEditMode ? "PATCH" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload),
        credentials: "include"
      })

      const projectResult = await projectRes.json()
      if (!projectRes.ok || !projectResult.success) {
        throw new Error (projectResult.error || 
          (isEditMode ? "فشل تحديث المشروع" : "فشل إضافة المشروع")
        )
      }

      resetForm()
      onSuccess()

    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "حدث خطا غير متوقع")
    }finally{
      setIsSubmitting(false)
    } 
  } 

  return {
    isEditMode,
    formRef,
    imagePreview,
    handleImageChange,
    clearImage,
    tags,
    tagInput,
    handleTagInputChange,
    handleTagKeyDown,
    addTag,
    removeTag,
    error,
    isSubmitting,
    handleSubmit,
    resetForm,
  }
}
