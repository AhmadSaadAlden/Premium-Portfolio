export interface Project {
    id: string
    image: string | null
    title: string
    description: string
    tags: string[]
    liveUrl: string | null
    githubUrl: string | null
    featured: boolean
    createdAt?: string
    updatedAt?: string
}

export interface PaginationMeta {
    total: number
    page: number
    limit: number
    totalPages: number
}

export interface ProjectsApiResponse {
    success: boolean
    data: Project[]
    pagination?: PaginationMeta
    error?: string
}