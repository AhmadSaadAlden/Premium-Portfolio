'use client'
import { translations } from "@/data/translations"
import { useAppSelector } from "@/store/hooks"
import { Code2, Cpu, Database, Wrench } from "lucide-react"
import SectionHeader from "../SectionHeader"
import MotionWrapper from "../motion/MotionWrapper"

import { useSkills } from "@/hooks/useSkills"
import SkillCard from "../SkillCard"

export default function Skills() {
  const language = useAppSelector(state => state.language.language)
  const t = translations[language].skills
  const {loading, error, skills} = useSkills()
  const categories = [
    { id: 'frontend', title: t.categories.frontend, icon: Code2 },
    { id: 'stateAndLogic', title: t.categories.stateAndLogic, icon: Cpu },
    { id: 'backend', title: t.categories.backend, icon: Database },
    { id: 'toolsAndWorkflow', title: t.categories.toolsAndWorkflow, icon: Wrench },
  ]

  return (
    <section id="skills" className="py-20 lg:py-28 relative overflow-hidden bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        <MotionWrapper direction="up" delay={0.1}>
          <div className="flex flex-col items-center text-center space-y-3 mb-16">
            <SectionHeader
              badge={t.skillsBadge || "My Expertise"}
              title={t.title}
              subtitle={t.subtitle}
            />
          </div>
        </MotionWrapper>

        { 
          error && !loading
          ?
            (
              <div className="text-center py-10 text-sm text-destructive">
                {error}
              </div>
            )
          :
            (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {categories.map((cat, idx) => {
                  const categorySkills = loading ? [] : skills.filter((s) => s.category === cat.id)
                  return (
                    <MotionWrapper key={cat.id} direction="up" delay={0.2 + idx * 0.15} scale={true}>
                      <SkillCard
                        category={cat}
                        skills={categorySkills}
                      />
                    </MotionWrapper>
                  )
                })}
              </div>
            )
        }
      </div>
    </section>
  )
}