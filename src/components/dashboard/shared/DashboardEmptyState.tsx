import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Plus, LucideIcon } from "lucide-react"

interface DashboardEmptyStateProps {
  icon: LucideIcon
  title: string
  description: string
  actionLabel: string
  onAction: () => void
}

export default function DashboardEmptyState({
  icon: Icon,
  title,
  description,
  actionLabel,
  onAction,
}: DashboardEmptyStateProps) {
  return (
    <Card className="w-full border-dashed border-2 border-border/80 bg-card/50 py-16 px-6 flex flex-col items-center justify-center text-center shadow-none">
      <CardHeader className="items-center pb-2 w-full flex flex-col items-center">
        <div className="p-4 rounded-full bg-primary/10 text-primary mb-3 w-fit mx-auto flex items-center justify-center">
          <Icon className="w-8 h-8" />
        </div>
        <CardTitle className="text-lg font-semibold text-foreground">
          {title}
        </CardTitle>
        <CardDescription className="text-muted-foreground mt-1 max-w-md text-xs sm:text-sm">
          {description}
        </CardDescription>
      </CardHeader>
      <CardContent className="pt-2">
        <Button
          type="button"
          variant="outline"
          onClick={onAction}
          className="gap-2 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          {actionLabel}
        </Button>
      </CardContent>
    </Card>
  )
}