import { Button } from "@/components/ui/button"
import { ChevronLeft, ChevronRight } from "lucide-react"

interface PaginationBarProps{
    currentPage: number
    totalPages: number
    isRtl: boolean
    pageInfoText: string
    prevLabel: string
    nextLabel: string
    onPageChange: (page: number) => void
}

export default function PaginationBar ({
    currentPage,
    totalPages,
    isRtl = false,
    pageInfoText,
    prevLabel,
    nextLabel,
    onPageChange,
}: PaginationBarProps) {
    // إذا كانت صفحة واحدة فقط أو أقل، لا داعي لإظهار شريط التنقل
    if (totalPages <= 1) return null

    return(
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-border/60">
            {/* 1. النص التوضيحي: صفحة X من Y */}
            <p className="text-xs sm:text-sm text-muted-foreground">
                {pageInfoText}
            </p>

            {/* 2. أزرار التنقل */}
            <div className="flex items-center gap-2">
                {/* زر السابق */}
                <Button
                    type="button"
                    variant={"outline"}
                    size={"sm"}
                    onClick={() => onPageChange(currentPage - 1)}
                    disabled={currentPage === 1}
                    className="gap-1.5 cursor-pointer"
                >
                    {isRtl ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
                    <span>{prevLabel}</span>
                </Button>

                {/* أرقام الصفحات */}
                <div className="flex items-center gap-1">
                    {Array.from({length : totalPages}, (_, index) => index + 1).map((pageNum) => (
                        <Button
                            key={pageNum}
                            type="button"
                            variant={currentPage === pageNum ? "default" : "outline"}
                            size={"sm"}
                            onClick={() => onPageChange(pageNum)}
                            className="w-8 h-8 p-0 cursor-pointer"
                        >
                            {pageNum}
                        </Button>
                    ))}
                </div>

                {/* زر التالي */}
                <Button
                    type="button"
                    variant="outline"
                    size="sm"
                    onClick={() => onPageChange(currentPage + 1)}
                    disabled={currentPage === totalPages}
                    className="gap-1.5 cursor-pointer"
                >
                    <span>{nextLabel}</span>
                    {isRtl ? <ChevronLeft className="w-4 h-4" /> : <ChevronRight className="w-4 h-4" />}
                </Button>
            </div>
        </div>
    )
}