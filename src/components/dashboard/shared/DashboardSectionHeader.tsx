import { Button } from "@/components/ui/button"
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Plus } from "lucide-react"

interface DashboardSectionHeaderProps {
    title: string
    description: string
    actionLabel: string
    onAction: () => void
}
export default function DashboardSectionHeader ({
    title,
    description,
    actionLabel,
    onAction,
} : DashboardSectionHeaderProps) {
  return (
    <Card className="border-border bg-card shadow-sm">
        <CardHeader
            className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 p-5 sm:p-6"
        >
            <div className="space-y-1">
                <CardTitle className="text-xl sm:text-2xl font-bold tracking-tight text-foreground">
                    {title}
                </CardTitle>
                <CardDescription className="text-xs sm:text-sm text-muted-foreground">
                    {description}
                </CardDescription>
            </div>
            <div className="w-full md:w-auto flex justify-start md:justify-end">
                <Button
                    type="button"
                    onClick={onAction}
                    className="gap-2 shadow-sm font-medium w-full sm:w-auto cursor-pointer"
                >
                    <Plus className="w-4 h-4" />
                    {actionLabel}
                </Button>
            </div>
        </CardHeader>
    </Card>
  )
}
