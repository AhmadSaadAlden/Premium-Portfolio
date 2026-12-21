'use client'
import { dashboardTranslations } from "@/data/dashboard-translations"
import { translations } from "@/data/translations"
import { useProjects } from "@/hooks/useProjects"
import { useAppSelector } from "@/store/hooks"
import DashboardSectionHeader from "../shared/DashboardSectionHeader"
import { FolderKanban, Loader2 } from "lucide-react"
import DashboardEmptyState from "../shared/DashboardEmptyState"
import ProjectCard from "./ProjectCard"
import { Project } from "@/types/project"
import PaginationBar from "../shared/PaginationBar"
import { useState } from "react"
import ProjectFormModal from "./ProjectFormModal"
import { tr } from "zod/v4/locales"
import { API_ENDPOINT } from "@/constants/apiEndpoint"

const ProjectsDashboard = () => {
  const [isFormModalOpen, setIsFormModalOpen] = useState(false)
  const [editingProject, setEditingProject] = useState<Project | null>(null)
  const [deletingId, setDeletingId] = useState<string | null>(null)

  const currentLang = useAppSelector((state) => state.language.language || 'ar') as 'ar'| "en"
  const t = dashboardTranslations[currentLang].project
  const mainTranslations = translations[currentLang].projects
  const isRtl = currentLang === "ar"

  const { 
    projects, 
    loading, 
    error, 
    currentPage, 
    totalPages, 
    goToPage, 
    refetch,
    refreshCurrentPage
  } = useProjects(6)

  const handleOpenAddModal = () => {
    setEditingProject(null)
    setIsFormModalOpen(true)
  }

  const handleEditProject = (project: Project) => {
    setEditingProject(project)
    setIsFormModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsFormModalOpen(false)
    setEditingProject(null)
  }

    const handleFormSuccess = () => {
    if (editingProject) {
      refreshCurrentPage()
    } else {
      refetch()
    }
  }

  const handleDeleteProject = async (id: string) => {
    const confirmMessage = currentLang === "ar"
      ? "هل أنت متأكد من حذف هذا المشروع نهائياً؟"
      : "Are you sure you want to delete this project?"

    if(!window.confirm(confirmMessage)) return

    try{
      setDeletingId(id)
      const res = await fetch(API_ENDPOINT.PROJECTS.BY_ID(id),{
        method: "DELETE",
        credentials: "include"
      })
      const result = await res.json()

      if (!res.ok && !result.success) {
        throw new Error(result.error || "فشل حذف المشروع")
      }

      if (projects.length === 1 && currentPage > 1) {
        goToPage(currentPage - 1)
      } else {
        refreshCurrentPage()
      }
    } catch (err) {
      console.error("Error deleting project:", err)
      alert(
        err instanceof Error
          ? err.message
          : currentLang === "ar"
          ? "حدث خطأ أثناء حذف المشروع"
          : "Failed to delete project"
      )
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div className="space-y-6" dir={isRtl ? "rtl" : "ltr"}>
      <DashboardSectionHeader 
        title={t.projectTitle}
        description={t.projectDescription}
        actionLabel={t.addNewProject}
        onAction={handleOpenAddModal}
      />

      {
        loading
        ?
          (
            <div className="flex h-[40vh] items-center justify-center overflow-hidden">
              <Loader2 className="h-8 w-8 animate-spin text-primary" />
            </div>
          )
        :
          (
            error
            ?
              (
                <div className="p-6 text-center text-destructive font-medium">
                  <p>{error}</p>
                </div>
              )
            :
              (
                projects.length === 0
                ?
                  (
                    <DashboardEmptyState 
                      icon={FolderKanban}
                      title={t.projectCardTitle}
                      description={t.projectCardDescription}
                      actionLabel={t.addProject}
                      onAction={handleOpenAddModal}
                    />
                  )
                :
                  (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                      {projects.map((project) => {
                        const projectTitle = mainTranslations.details[project.title as keyof typeof mainTranslations.details] ||project.title
                        const projectDesc = mainTranslations.details[project.description as keyof typeof mainTranslations.details] ||project.description
                        
                        return (
                          <div
                            key={project.id}
                            className={deletingId === project.id ? "opacity-50 pointer-events-none" : ""}
                          >
                            <ProjectCard 
                              project={project}
                              translatedTitle={projectTitle}
                              translatedDesc={projectDesc}
                              isAdminView={true}
                              viewCodeText={mainTranslations.viewCode}
                              liveDemo={mainTranslations.liveDemo}
                              featuredText={mainTranslations.featuredBadge ||
                                (currentLang === "ar" ? "مميز" : "Featured")
                              }
                              editText={t.edit}
                              deleteText={t.delete}
                              onEdit={handleEditProject}
                              onDelete={handleDeleteProject}
                            />
                          </div>
                        )
                      })}
                    </div>
                  )
              )
          )
      }
      {/* 3. شريط التنقل المشترك */}
      <PaginationBar 
        currentPage={currentPage}
        totalPages={totalPages}
        isRtl={isRtl}
        pageInfoText={t.pageOf
          .replace("{current}", String(currentPage))
          .replace("{total}", String(totalPages))
        }
        prevLabel={t.previous}
        nextLabel={t.next}
        onPageChange={goToPage}
      />

      {/* مودال إضافة مشروع جديد */}
      <ProjectFormModal
        key={editingProject ? `edit-${editingProject.id}` : "add-project"}
        isOpen={isFormModalOpen}
        onClose={handleCloseModal}
        onSuccess={handleFormSuccess}
        initialProject={editingProject}
        isRtl={isRtl}
      />
    </div>
  )
}

export default ProjectsDashboard