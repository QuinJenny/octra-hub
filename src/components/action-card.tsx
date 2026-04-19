import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { LucideIcon } from "lucide-react"
import Link from "next/link"

interface ActionCardProps {
  title: string
  description: string
  icon: LucideIcon
  actionText: string
  actionHref: string
  isExternal?: boolean
}

export function ActionCard({ title, description, icon: Icon, actionText, actionHref, isExternal }: ActionCardProps) {
  return (
    <Card className="flex flex-col h-full border-white/10 hover:border-primary/50 transition-all duration-300 group">
      <CardHeader>
        <div className="mb-4 inline-block rounded-lg bg-white/5 p-3 text-white group-hover:text-primary transition-colors">
          <Icon className="h-8 w-8" />
        </div>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardFooter className="mt-auto">
        <Button variant="outline" className="w-full" asChild>
          {isExternal ? (
            <a href={actionHref} target="_blank" rel="noopener noreferrer">
              {actionText}
            </a>
          ) : (
            <Link href={actionHref}>{actionText}</Link>
          )}
        </Button>
      </CardFooter>
    </Card>
  )
}
