import { API_ENDPOINT } from "@/constants/apiEndpoint";
import { Skill, SkillCategory, SkillLevel, SkillsApiResponse } from "@/types/skill";
import { useCallback, useEffect, useState } from "react";

export interface CreateSkillInput {
    name: string
    category: SkillCategory
    level: SkillLevel
} 

export type UpdateSkillInput = Partial<CreateSkillInput>

export function useSkills() {
    const [skills, setSkills] = useState<Skill[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    const fetchSkills = useCallback(async (signal?: AbortSignal) => {
        try{
            const response = await fetch(API_ENDPOINT.SKILLS.BASE, {
                signal,
                credentials : 'include'
            })
                const result : SkillsApiResponse= await response.json()

            if (response.ok && result.success) {
                setSkills(result.data || [])
                setError(null)
            } else {
                setError(result.error || 'حدث خطأ اثناء جلب المهارات')
            }
        } catch(error : unknown) {
            if (error instanceof Error && error.name === 'AbortError') return
            console.log('Error Fetching Skills', error)
            setError('تعذر الاتصال بالسيرفر لجلب المهارات')
        } finally {
            if (!signal?.aborted) {
                setLoading(false)
            }
        }
    }, [])

    useEffect(() => {
        const controller = new AbortController()
        const timer = setTimeout(() => {
            fetchSkills(controller.signal)
        }, 0)
        return () => {
            clearTimeout(timer)
            controller.abort()
        }
    }, [fetchSkills])

    const addSkill = async (payload: CreateSkillInput): Promise<boolean> => {
        try{
            setError(null)
            const response = await fetch(API_ENDPOINT.SKILLS.BASE, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify(payload)
            })

            const result = await response.json()

            if (!response.ok || !result.success) {
                setError(result.error || "حدث خطأ اثناء أضافة المهارة")
                return false
            }

            if (result.data) {
                setSkills((prev) => [...prev, result.data])
            } else {
                await fetchSkills()
            }

            return true 
        } catch (err : unknown) {
            console.log("Error Adding Skill", err)
            setError("تعذر الاتصال بالسيرفر لحفظ المهارة")
            return false
        }
    }

    const updateSkill = async (id: string, payload:UpdateSkillInput): Promise<boolean> => {
        try {
            setError(null)
            const cleanPayload: UpdateSkillInput = {
                ...(payload.name !== undefined ? { name: payload.name } : {}),
                ...(payload.category !== undefined ? { category: payload.category } : {}),
                ...(payload.level !== undefined ? { level: payload.level } : {}),
            }

            const response = await fetch(API_ENDPOINT.SKILLS.BY_ID(id), {
                method: "PATCH",
                headers: {
                    "Content-Type": "application/json",
                },
                credentials: "include",
                body: JSON.stringify(cleanPayload),
            })

            const result = await response.json()

            if (!response.ok || !result.success) {
                setError(result.error || "حدث خطأ أثناء تعديل المهارة")
                return false
            }

            if (result.data) {
                setSkills((prev) =>
                    prev.map((item) => (item.id === id ? result.data : item))
                )
            } else {
                await fetchSkills()
            }

            return true
        } catch (err: unknown) {
            console.log("Error Updating Skill", err)
            setError("تعذر الاتصال بالسيرفر لتعديل المهارة")
            return false
        }
    }

    const deleteSkill = async (id: string): Promise<boolean> => {
        try {
            setError(null)
            const response = await fetch(API_ENDPOINT.SKILLS.BY_ID(id), {
                method: "DELETE",
                credentials: "include",
            })

            const result = await response.json()

            if (!response.ok || !result.success) {
                setError(result.error || "حدث خطأ أثناء حذف المهارة")
                return false
            }

            setSkills((prev) => prev.filter((item) => item.id !== id))
            return true
        } catch (err: unknown) {
            console.log("Error Deleting Skill", err)
            setError("تعذر الاتصال بالسيرفر لحذف المهارة")
            return false
        }
    }

    return {
        skills,
        error,
        loading,
        fetchSkills,
        addSkill,
        updateSkill,
        deleteSkill,
    }
}