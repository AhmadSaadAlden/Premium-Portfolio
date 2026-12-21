'use client'

import { MouseEvent, useState } from "react"
import { LucideIcon } from "lucide-react"
import { cn } from "@/lib/utils"
import { Skill } from "@/types/skill"


interface SkillCardProps {
  category: {
    id: string
    title: string
    icon: LucideIcon
  }
  skills: Skill[]
}

export default function SkillCard({ category, skills }: SkillCardProps) {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const Icon = category.icon

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <div
      onMouseMove={handleMouseMove}
      style={{
        '--mouse-x': `${mousePos.x}px`,
        '--mouse-y': `${mousePos.y}px`,
      } as React.CSSProperties}
      className={cn(
        "group relative rounded-3xl bg-border/40 p-[1px] transition-all duration-300",
        "hover:shadow-xl hover:shadow-primary/5 h-full"
      )}
    >
      {/* 1. طبقة الحد المتدرج التفاعلي مع الماوس */}
      <div
        className="pointer-events-none absolute -inset-px rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: `radial-gradient(350px circle at var(--mouse-x) var(--mouse-y), #60a5fa, #34d399, #a855f7, transparent 80%)`,
        }}
      />

      {/* 2. الحاوي الداخلي */}
      <div className="relative z-10 h-full w-full rounded-[23px] bg-background/90 backdrop-blur-md p-6 space-y-6">
        <div className="flex items-center gap-3 border-b border-border/40 pb-4">
          <div className="p-2.5 rounded-xl bg-primary/10 text-primary shrink-0 transition-transform duration-300 group-hover:scale-110">
            <Icon className="w-5 h-5" />
          </div>
          <h3 className="text-lg font-bold text-foreground">
            {category.title}
          </h3>
        </div>

        <div className="flex flex-wrap gap-2" dir="ltr">
          {skills.length === 0 ? (
            <div className="text-xs text-muted-foreground py-2">
              No skills found
            </div>
          ) : (
            skills.map((skill, index) => (
              <div
                key={skill.id || `${skill.name}-${index}`}
                title={skill.level ? `Level: ${skill.level}` : undefined}
                className={cn(
                  "px-3.5 py-2 rounded-xl border border-border/50 bg-muted/50",
                  "hover:bg-primary/10 hover:border-primary/30",
                  "transition-colors flex items-center gap-2 cursor-pointer"
                )}
              >
                <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                <span className="text-xs sm:text-sm font-medium text-foreground">
                  {skill.name}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}