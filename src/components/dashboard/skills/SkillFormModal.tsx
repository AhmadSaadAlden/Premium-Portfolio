'use client'

import { Button } from "@/components/ui/button"
import { DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter,} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { dashboardTranslations } from "@/data/dashboard-translations"
import { useAppSelector } from "@/store/hooks"
import { Skill, SkillCategory, SkillLevel } from "@/types/skill"
import { Dialog, } from "@/components/ui/dialog"
import { FormEvent, useEffect, useState } from "react"
import { cn } from "@/lib/utils"

export type SkillLevelOption = SkillLevel

const SKILL_LEVELS: SkillLevelOption[] = [
    'Beginner',
    'Intermediate',
    'Advanced',
    'Expert',
]

const CATEGORY_KEYS: SkillCategory[] = [
    'frontend',
    'stateAndLogic',
    'backend',
    'toolsAndWorkflow',
]

interface SkillFormModalProps {
    isOpen: boolean
    onClose: () => void
    onSubmit: (data: {
        name: string
        category: SkillCategory
        level: SkillLevelOption
    }) => Promise<void> | void
    initialData?: Skill | null
}

export default function SkillFormModal ({
    isOpen,
    onClose,
    onSubmit,
    initialData,
}: SkillFormModalProps) {
    const currentLang = useAppSelector((state) => state.language.language || "ar") as "ar" | "en"
    const skillDict = dashboardTranslations[currentLang].skill
    const t = skillDict.form
    const categoriesMap = skillDict.categories as Record<string, string>

    const [name, setName] = useState('')
    const [category, setCategory] = useState<SkillCategory>('frontend')
    const [level, setLevel] = useState<SkillLevelOption>('Intermediate')
    const [errorMsg, setErrorMsg] = useState<string | null>(null)
    const [isSubmiting, setIsSubmiting] = useState(false)

    useEffect(() => {
        if(!isOpen) return
        const timer = setTimeout(() => {
            if (initialData) {
                setName(initialData.name || '')
                setCategory(initialData.category)
                setLevel(initialData.level as SkillLevelOption || 'Intermediate')
            } else {
                setName('')
                setCategory('frontend')
                setLevel('Intermediate')
            }
            setErrorMsg(null)
            setIsSubmiting(false)
        }, 0)

        return () => clearTimeout(timer)
        
    }, [isOpen, initialData])

    const isEditing = Boolean(initialData)
    
    const resetAndClose = () => {
        setName('')
        setCategory('frontend')
        setLevel('Intermediate')
        setErrorMsg(null)
        setIsSubmiting(false)
        onClose()
    }

    const handleFormSubmit = async (e: FormEvent) => {
        e.preventDefault()
        const trimmedName = name.trim()
        if (!trimmedName || !category || !level) {
            setErrorMsg(t.requiredError)
            return
        }
        setErrorMsg(null)
        setIsSubmiting(true)
        try{
            await onSubmit({
                name: trimmedName,
                category,
                level,
            })
            resetAndClose()
        } catch {
            setErrorMsg(t.requiredError)
        } finally {
            setIsSubmiting(false)
        }
    }

    return (
        <Dialog 
            open={isOpen} 
            onOpenChange={(open: unknown) => !open && resetAndClose()}
        >
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{isEditing ? t.editTitle : t.addTitle}</DialogTitle>
                    <DialogDescription>{isEditing ? t.editDescription : t.addDescription}</DialogDescription>
                </DialogHeader>

                <form onSubmit={handleFormSubmit} className="space-y-4">
                    <div className="space-y-2">
                        <Label htmlFor="skill-name">{t.fieldName}</Label>
                        <Input 
                            id="skill-name"
                            type="text"
                            dir="ltr"
                            placeholder={t.fieldNamePlaceholder}
                            className="text-left"
                            onChange={(e) => setName(e.target.value)}
                            value={name}
                        />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="skill-category">{t.fieldCategory}</Label>
                        <select 
                            id="skill-category"
                            onChange={(e) => setCategory(e.target.value as SkillCategory)}
                            value={category}
                            className={cn(
                                "flex h-10 w-full",
                                "rounded-md border border-input",
                                "bg-background px-3 py-2 text-sm text-foreground",
                                "focus:outline-none focus:ring-2 focus:ring-ring",
                            )}
                        >
                            {CATEGORY_KEYS.map((key) => (
                                <option key={key} value={key}>
                                    {categoriesMap[key] ?? key}
                                </option>
                            ))}
                        </select>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="skill-level">{t.fieldLevel}</Label>
                        <select 
                            id="skill-level"
                            onChange={(e) => setLevel(e.target.value as SkillLevelOption)}
                            value={level}
                            className={cn(
                                "flex h-10 w-full",
                                "rounded-md border border-input",
                                "bg-background px-3 py-2 text-sm text-foreground",
                                "focus:outline-none focus:ring-2 focus:ring-ring",
                            )}
                        >
                            {SKILL_LEVELS.map((lvl) => (
                                <option key={lvl} value={lvl}>
                                    {lvl}
                                </option>
                            ))}
                        </select>
                    </div>
                    {errorMsg && (
                        <Label className="text-xs text-destructive block">{errorMsg}</Label>
                    )}
                    <DialogFooter>
                        <Button
                            type={"button"}
                            variant={"outline"}
                            disabled={isSubmiting}
                            className={"cursor-pointer"}
                            onClick={onClose}
                        >
                            {t.cancel}
                        </Button>
                        <Button
                            type={"submit"}
                            disabled={isSubmiting}
                            className={"cursor-pointer"}
                        >
                            {isSubmiting ? t.saving : (isEditing ? t.saveUpdate : t.saveCreate)}
                        </Button>
                    </DialogFooter>
                </form>
            </DialogContent>
        </Dialog>
    )
}