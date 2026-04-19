import { LucideIcon } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

interface StatCardProps {
  title: string
  value: string
  icon: LucideIcon
  description?: string
}

export function StatCard({ title, value, icon: Icon, description }: StatCardProps) {
  return (
    <Card className="border-primary/20 bg-primary/5 hover:bg-primary/10 transition-colors">
      <CardContent className="p-6">
        <div className="flex items-center justify-between">
          <div className="rounded-lg bg-primary/20 p-2 text-primary">
            <Icon className="h-6 w-6" />
          </div>
        </div>
        <div className="mt-4">
          <p className="text-sm font-medium text-white/50">{title}</p>
          <h3 className="text-2xl font-bold text-white">{value}</h3>
          {description && <p className="mt-1 text-xs text-white/30">{description}</p>}
        </div>
      </CardContent>
    </Card>
  )
}
