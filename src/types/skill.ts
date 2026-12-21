import { LucideIcon } from "lucide-react"

export type DefaultSkillCategory = 
    | 'frontend'
    | 'stateAndLogic'
    | 'backend'
    | 'toolsAndWorkflow'

export type SkillCategory = DefaultSkillCategory | (string & {})

export type SkillLevel = 
    | 'Beginner'
    | 'Intermediate'
    | 'Advanced'
    | 'Expert';

export const SKILL_LEVELS: SkillLevel[] = [
    'Beginner',
    'Intermediate',
    'Advanced',
    'Expert',
];

export interface Skill {
    id: string
    name: string
    category: SkillCategory
    level?: SkillLevel | null
    createdAt?: string | Date
    updatedAt?: string | Date
}

export interface SkillCategoryConfig {
    id: SkillCategory
    title: string
    icon: LucideIcon
}

export interface CreateSkillPayload {
    name: string
    category: SkillCategory
    level?: SkillLevel
}

export interface UpdateSkillPayload {
    name: string
    category?: SkillCategory
    level?: SkillLevel | null
}

export interface SkillsApiResponse { 
    success: boolean
    data: Skill[]
    error?: string
}