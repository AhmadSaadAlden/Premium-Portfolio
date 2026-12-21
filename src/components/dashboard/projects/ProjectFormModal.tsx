"use client"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Loader2, Upload, X, ImagePlus } from "lucide-react"
import { useAppSelector } from "@/store/hooks"
import { dashboardTranslations } from "@/data/dashboard-translations"
import { Project } from "@/types/project"
import { useProjectForm } from "@/hooks/useProjectForm"

interface ProjectFormModalProps {
  isOpen: boolean
  onClose: () => void
  onSuccess: () => void
  initialProject?: Project | null
  isRtl?: boolean
}

export default function ProjectFormModal({
  isOpen,
  onClose,
  onSuccess,
  initialProject = null,
  isRtl = true,
}: ProjectFormModalProps) {
  const {
    isEditMode,
    formRef,
    imagePreview,
    handleImageChange,
    clearImage,
    tags,
    tagInput,
    handleTagInputChange,
    handleTagKeyDown,
    removeTag,
    isSubmitting,
    error,
    handleSubmit,
  } = useProjectForm({
    
    initialProject,
    onSuccess: () => {
      onSuccess()
      onClose()
    },
  })

  const currentLang = useAppSelector((state) => state.language.language || "ar") as "ar" | "en"
  const tAdd = dashboardTranslations[currentLang].project.add
  const tEdit = dashboardTranslations[currentLang].project.editModal
  const modalTitle = isEditMode ? tEdit.modalEditTitle : tAdd.modalTitle
  const modalDescription = isEditMode ? tEdit.modalEditDescription : tAdd.modalDescription
  const submitButtonLabel = isEditMode ? tEdit.saveProject : tAdd.saveProject

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
        <DialogContent
            className="sm:max-w-lg max-h-[90vh] overflow-y-auto"
            dir={isRtl ? "rtl" : "ltr"}
        >
            <DialogHeader>
                <DialogTitle>
                    {modalTitle}
                </DialogTitle>
                <DialogDescription>
                    {modalDescription}
                </DialogDescription>
            </DialogHeader>

            <form 
                key={initialProject?.id ?? "create-project"}
                ref={formRef} 
                onSubmit={handleSubmit} 
                className="space-y-4 mt-2"
            >
                {/* رسالة الخطأ إن وجدت */}
                {error && (
                    <div className="p-3 rounded-md bg-destructive/10 border border-destructive/30 text-destructive text-xs sm:text-sm font-medium">
                        {error}
                    </div>
                )}

                {/* عنوان المشروع */}
                <div className="space-y-1.5">
                    <Label htmlFor="title">
                        {tAdd.fieldTitle}
                    </Label>
                    <Input
                        id="title"
                        name="title"
                        type="text"
                        required
                        placeholder={tAdd.fieldTitlePlaceholder}
                        defaultValue={initialProject?.title ?? ""}
                    />
                </div>

                {/* وصف المشروع */}
                <div className="space-y-1.5">
                    <Label htmlFor="description">
                        {tAdd.fieldDescription}
                    </Label>
                    <Textarea
                        id="description"
                        name="description"
                        rows={3}
                        required
                        placeholder={tAdd.fieldDescriptionPlaceholder}
                        defaultValue={initialProject?.description ?? ""}
                    />
                </div>

                {/* التقنيات: كل تاغ كعنصر مستقل جنب بعضه */}
                <div className="space-y-2">
                    <Label htmlFor="tags">
                        {tAdd.fieldTags}
                    </Label>
                    <div className="min-h-11 w-full rounded-md border border-input bg-background px-3 py-2 flex flex-wrap items-center gap-2 focus-within:ring-2 focus-within:ring-ring">
                        {tags.map((tag) => (
                            <span
                                key={tag}
                                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium bg-primary/15 text-primary border border-primary/25"
                            >
                            <span>{tag}</span>
                            <button
                                type="button"
                                onClick={() => removeTag(tag)}
                                className="hover:text-destructive transition-colors cursor-pointer"
                                aria-label={`Remove ${tag}`}
                            >
                                <X className="w-3.5 h-3.5" />
                            </button>
                            </span>
                        ))}
                        <input
                            id="tags"
                            name="tagsInput"
                            type="text"
                            value={tagInput}
                            onChange={handleTagInputChange}
                            onKeyDown={handleTagKeyDown}
                            placeholder={tags.length === 0 ? tAdd.fieldTagsPlaceholder : ""}
                            className="flex-1 min-w-[120px] bg-transparent text-sm outline-none placeholder:text-muted-foreground"
                            
                        />
                    </div>
                </div>

                {/* روابط المعاينة و GitHub */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                        <Label htmlFor="liveUrl">
                            {tAdd.fieldLiveUrl}
                        </Label>
                        <Input
                            id="liveUrl"
                            name="liveUrl"
                            type="url"
                            placeholder={tAdd.fieldLiveUrlPlaceholder}
                            defaultValue={
                            initialProject?.liveUrl && initialProject.liveUrl !== "#"
                                ? initialProject.liveUrl
                                : ""
                            }
                        />
                        </div>

                        <div className="space-y-1.5">
                        <Label htmlFor="githubUrl">
                            {tAdd.fieldGithubUrl}
                        </Label>
                        <Input
                            id="githubUrl"
                            name="githubUrl"
                            type="url"
                            placeholder={tAdd.fieldGithubUrlPlaceholder}
                            defaultValue={initialProject?.githubUrl ?? ""}
                        />
                    </div>
                </div>

                {/* رفع صورة المشروع + معاينة فورية */}
                <div className="space-y-2">
                    <Label htmlFor="image">
                        {tAdd.fieldImage}
                    </Label>

                    {imagePreview ? (
                    <div className="relative rounded-lg border border-border overflow-hidden bg-muted/30">
                        <img
                            src={imagePreview}
                            alt="Preview"
                            className="w-full h-44 object-cover"
                        />
                        <Button
                            type="button"
                            variant="destructive"
                            size="icon"
                            onClick={clearImage}
                            className="absolute top-2 end-2 h-7 w-7 rounded-full shadow cursor-pointer"
                            title={tAdd.fieldImagePlaceholder}
                        >
                            <X className="w-4 h-4" />
                        </Button>
                    </div>
                    ) : (
                    <label
                        htmlFor="image"
                        className="flex flex-col items-center justify-center gap-2 p-6 border-2 border-dashed border-border rounded-lg cursor-pointer hover:bg-muted/40 transition-colors text-center"
                    >
                        <ImagePlus className="w-7 h-7 text-muted-foreground" />
                        <span className="text-xs sm:text-sm text-muted-foreground">
                        {tAdd.fieldImagePlaceholder}
                        </span>
                    </label>
                    )}

                    <input
                        id="image"
                        name="image"
                        type="file"
                        accept="image/*"
                        onChange={handleImageChange}
                        className="hidden"
                        
                    />
                </div>

                {/* مشروع مميز */}
                <div className="flex items-center gap-2 pt-1">
                    <input
                        id="featured"
                        name="featured"
                        type="checkbox"
                        className="w-4 h-4 accent-primary rounded cursor-pointer"
                        defaultChecked={initialProject?.featured ?? false}
                    />
                    <Label htmlFor="featured" className="cursor-pointer text-sm">
                        {tAdd.fieldFeatured}
                    </Label>
                </div>

                {/* أزرار الإلغاء والحفظ */}
                <DialogFooter className="gap-2 pt-3">
                    <Button
                        type="button"
                        variant="outline"
                        onClick={onClose}
                        disabled={isSubmitting}
                        className="cursor-pointer"
                    >
                        {tAdd.cancel}
                    </Button>
                    <Button
                        type="submit"
                        disabled={isSubmitting}
                        className="gap-2 cursor-pointer"
                    >
                        {isSubmitting ? (
                        <>
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span>{tAdd.saving}</span>
                        </>
                    ) : (
                        <>
                            <Upload className="w-4 h-4" />
                            <span>{submitButtonLabel}</span>
                        </>
                    )}
                    </Button>
                </DialogFooter>
            </form>
        </DialogContent>
    </Dialog>
  )
}