'use client'
import { API_ENDPOINT } from "@/constants/apiEndpoint";
import { Project, ProjectsApiResponse } from "@/types/project";
import { useCallback, useEffect, useState } from "react";

export function useProjects (limit: number = 6) {
    const [projects, setProjects] = useState<Project[]>([])
    const [loading, setLoading] = useState<boolean>(true)
    const [error, setError] = useState<string | null>(null)

    // حالات الـ Pagination
    const [currentPage, setCurrentPage] = useState<number>(1)
    const [totalPages, setTotalPages] = useState<number>(1)
    const [refreshTick, setRefreshTick] = useState<number>(0)
        
    useEffect(() => {
        const controller = new AbortController()

        async function fetchProjects() {
            try{
                const response = await fetch(`${API_ENDPOINT.PROJECTS.BASE}?page=${currentPage}&limit=${limit}`, {
                    signal: controller.signal,
                    credentials: "include"
                })
                const result: ProjectsApiResponse  = await response.json()

                if (response.ok && result.success) {
                    setProjects(result.data || [])
                    setTotalPages(result.pagination?.totalPages || 1)
                    setError(null)
                } else {
                    setError(result.error || 'حدث خطأ اثناء جلب المشاريع')
                }

            } catch(error : unknown){
                if (error instanceof Error && error.name === "AbortError") return
                console.error("Error Fetching projects:", error)
                setError("تعذر الاتصال بالسيرفر لجلب المشاريع")
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false)
                }
            }
        }
        fetchProjects()

        return () => controller.abort()
    }, [currentPage, limit, refreshTick])

    // دالة الانتقال إلى صفحة محددة
    const goToPage = useCallback(
        (page: number) => {
            const safePage = Math.max(1, Math.min(page, totalPages))
            if (safePage !== currentPage) {
                setLoading(true)
                setCurrentPage(safePage)
            }
        }, [currentPage, totalPages]
    )

    const refetch = useCallback(() => {
        setCurrentPage(1)
        setRefreshTick((prev) => prev + 1)
    }, [])

    const refreshCurrentPage = useCallback(() => {
        setRefreshTick((prev) => prev + 1)
    }, [])

    return {
        projects,
        loading,
        error,
        currentPage,
        totalPages,
        goToPage,
        refetch,
        refreshCurrentPage,
    }
}
