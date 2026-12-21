import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { cn } from "@/lib/utils"
import { Project } from "@/types/project"
import { ExternalLink, FolderKanban, Pencil, Star, Trash2 } from "lucide-react"
import Image from "next/image"
import { FaGithub } from "react-icons/fa"

interface ProjectCardProps {
    project : Project
    translatedTitle : string
    translatedDesc : string
    isAdminView ?: boolean
    viewCodeText : string
    liveDemo : string
    featuredText : string
    editText ?: string
    deleteText ?: string
    onEdit ?: ( project : Project ) => void
    onDelete ?: ( id : string ) => void
}

export default function ProjectCard({
    project,
    translatedTitle,
    translatedDesc,
    isAdminView = false,
    viewCodeText,
    liveDemo,
    featuredText,
    editText = 'Edit',
    deleteText = 'Delete',
    onEdit,
    onDelete,
} : ProjectCardProps) {
    return (
        <Card
            className={cn(
                "group flex flex-col justify-between overflow-hidden",
                "border-border bg-card shadow-sm",
                "hover:shadow-lg transition-all duration-300 hover:scale-105",
            )}
        >
            <div>
                {/* 1. قسم الصورة أو أيقونة بديلة في حال عدم وجود صورة */}
                <div className="relative h-48 w-full overflow-hidden bg-muted">
                    {
                        project.image
                        ?
                            (
                                <img
                                    src={project.image}
                                    alt={translatedTitle}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                            )
                        :
                            (
                                <div className="flex h-full w-full items-center justify-center bg-primary/5 text-primary/40">
                                    <FolderKanban className="h-12 w-12" />
                                </div>
                            )
                    }

                    {/* شارة المشروع المميز (Featured) */}
                    {
                        project.featured 
                        &&
                            (
                                <Badge className="absolute top-3 start-3 gap-1 bg-primary/90 text-primary-foreground shadow-xs">
                                    <Star className="h-3 w-3 fill-current" />
                                    <span>{featuredText}</span>
                                </Badge>
                            )
                    }
                </div>

                {/* 2. العنوان والوصف */}
                <CardHeader>
                    <h3 className="text-lg font-bold text-foreground line-clamp-1">
                        {translatedTitle}
                    </h3>
                    <p className="text-xs sm:text-sm text-muted-foreground line-clamp-2 mt-1.5 leading-relaxed">
                        {translatedDesc}
                    </p>
                </CardHeader>

                {/* 3. التقنيات المستخدمة (Tags) */}
                <CardContent className="p-5 pt-2">
                    {
                        project.tags && project.tags.length > 0
                        &&
                            (
                                <div>
                                    {project.tags.map((tag) => (
                                        <Badge 
                                            key={tag}
                                            variant={"secondary"}
                                            className="text-[11px] font-medium px-2 py-0.5"
                                        >
                                            {tag}
                                        </Badge>
                                    ))}
                                </div>
                            )
                    }
                </CardContent>
            </div>

            {/* 4. تذييل البطاقة: روابط المعاينة + أزرار الإدارة */}
            <CardFooter
                className="flex flex-col gap-3 border-t border-border/60 p-4 bg-muted/20"
            >
                {/* روابط المعاينة والكود */}
                <div className="flex w-full items-center justify-between gap-2">
                    {
                        project.liveUrl && project.liveUrl !== "#"
                        ?
                            (
                                <a href={project.liveUrl}>
                                    <ExternalLink className="h-3.5 w-3.5" />
                                    <span>{liveDemo}</span>
                                </a>
                            )
                        :   
                            (
                                <span />
                            ) 
                    }

                    {
                        project.githubUrl 
                        && 
                            (
                                <a
                                    href={project.githubUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className={cn(
                                        "inline-flex items-center gap-1.5",
                                        "text-xs font-medium text-muted-foreground",
                                        "hover:text-foreground transition-colors",
                                    )}
                                >
                                    <FaGithub className="h-3.5 w-3.5" />
                                    <span>{viewCodeText}</span>
                                </a>
                            )
                    }
                </div>

                {/* أزرار التعديل والحذف (تظهر فقط في لوحة التحكم) */}
                {
                    isAdminView
                    &&
                        (
                            <div className="flex w-full items-center gap-2 pt-2 border-t border-border/50">
                                <Button
                                    type="button"
                                    variant={"outline"}
                                    size={"sm"}
                                    onClick={() => onEdit?.(project)}
                                    className="flex-1 gap-1.5 h-8 text-xs cursor-pointer"
                                >
                                    <Pencil className="h-3.5 w-3.5" />
                                    <span>{editText}</span>
                                </Button>

                                <Button
                                    type="button"
                                    variant={"destructive"}
                                    size={"sm"}
                                    onClick={() => onDelete?.(project.id)}
                                    className="flex-1 gap-1.5 h-8 text-xs cursor-pointer"
                                >
                                    <Trash2 className="h-3.5 w-3.5" />
                                    <span>{deleteText}</span>
                                </Button>
                            </div>
                        )
                }
            </CardFooter>
        </Card>
    )
}