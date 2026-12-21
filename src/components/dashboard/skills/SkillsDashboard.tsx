'use client'
import { useAppSelector } from "@/store/hooks"
import DashboardSectionHeader from "../shared/DashboardSectionHeader"
import { dashboardTranslations } from "@/data/dashboard-translations"
import { CreateSkillInput, useSkills } from "@/hooks/useSkills"
import DashboardEmptyState from "../shared/DashboardEmptyState"
import { Wrench } from "lucide-react"
import { Skeleton } from "@/components/ui/skeleton"
import { useState } from "react"
import SkillFormModal from "./SkillFormModal"
import { Button } from "@/components/ui/button"
import { Skill } from "@/types/skill"
import { toast } from "sonner"


const SkillsDashboard = () => {
    const currentLang = useAppSelector((state) => state.language.language || 'ar') as 'ar' | 'en'
    const t = dashboardTranslations[currentLang].skill
    const {skills, error, loading, addSkill, updateSkill, deleteSkill,} = useSkills()
    const [isAddOpen, setIsAddOpen] = useState(false)
    const [editingSkill, setEditingSkill] = useState<Skill | null>(null)
    const [deletingId, setDeletingId] = useState<string | null>(null)

    const handleOpenCreate = () => {
        setEditingSkill(null)
        setIsAddOpen(true)
    }

    const handleCloseCreate = () => {
        setIsAddOpen(false);
        setEditingSkill(null)
    };

    const handleFormSubmit = async (data: CreateSkillInput) => {
        if (editingSkill) {
            const update = await updateSkill(editingSkill.id,data)
            if (!update) {
                throw new Error("Failed to update skill")
            }
            toast.success("تم تعديل المهارة بنجاح")
        } else {
            const created = await addSkill(data)
            if(!created){
                throw new Error("Failed to create skill")
            }
            toast.success("تم إضافة المهارة بنجاح")
        }
    }

    const handleOpenEdit = (skill: Skill) => {
        setEditingSkill(skill)
        setIsAddOpen(true)
    }

    const handleDelete = async (id: string) => {
        setDeletingId(id)
        try {
            const deleted = await deleteSkill(id)
            if (deleted) {
                toast.success("تم حذف المهارة بنجاح")
            } else {
                toast.error("فشل حذف المهارة")
            }
        } finally {
            setDeletingId(null)
        }
    }

    if (loading) {
        return (
            <div className="space-y-6">
                <Skeleton className="h-24 rounded-xl w-full animate-shimmer" />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Skeleton className="h-14 w-full rounded-xl bg-muted animate-shimmer" />
                    <Skeleton className="h-14 w-full rounded-xl bg-muted animate-shimmer" />
                    <Skeleton className="h-14 w-full rounded-xl bg-muted animate-shimmer" />
                    <Skeleton className="h-14 w-full rounded-xl bg-muted animate-shimmer" />
                </div>
            </div>
        )
    }

    if (error) {
        return (
        <div className="rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm text-destructive">
            {error}
        </div>
        )
    }

  return (
    <div>
        <DashboardSectionHeader 
            title={t.skillTitle}
            description={t.skillDescription}
            actionLabel={t.addNewSkill}
            onAction={handleOpenCreate}
        />

        {
            skills.length === 0
            ?
                (
                    <DashboardEmptyState 
                        icon={Wrench}
                        title={t.emptyTitle}
                        description={t.emptyDescription}
                        actionLabel={t.addSkill}
                        onAction={handleOpenCreate}
                    />
                )
            :
                (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6">
                        {skills.map((skill) => (
                            <div
                                key={skill.id}
                                className="rounded-xl border border-border bg-card p-4 flex items-center justify-between gap-3 transition-all duration-300 hover:scale-105 cursor-pointer"
                            >
                                <span dir="ltr" className="font-medium text-foreground">
                                    {skill.name}
                                </span>
                                <span dir="ltr" className="text-xs px-2.5 py-1 rounded-md bg-muted text-muted-foreground">
                                    {skill.level}
                                </span>

                                <div >
                                    <Button
                                    type={"button"}
                                    className="text-xs px-2.5 py-1 rounded-md border border-border hover:bg-muted hover:text-accent-foreground cursor-pointer"
                                    onClick={() => handleOpenEdit(skill)}
                                    >
                                        {t.edit}
                                    </Button>
                                    <Button
                                        type={"button"}
                                        className="text-xs px-2.5 py-1 rounded-md border border-border hover:bg-destructive hover:text-accent-foreground bg-destructive cursor-pointer"
                                        onClick={() => handleDelete(skill.id)}
                                        disabled={deletingId === skill.id}
                                    >
                                        {t.delete}
                                    </Button>
                                </div>
                            </div>
                        ))}
                    </div>
                )
        }
        <SkillFormModal 
            isOpen= {isAddOpen}
            onClose={handleCloseCreate}
            onSubmit={handleFormSubmit}
            initialData={editingSkill}
        />
    </div>
  )
}

export default SkillsDashboard