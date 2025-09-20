export type UserRole = 'USER' | 'DISTRICT_HEAD' | 'ADMIN'
export type ReportCategory = 'POTHOLES' | 'GRAFFITI' | 'STREETLIGHTS' | 'TRASH' | 'SIDEWALK' | 'WATER' | 'ELECTRICITY' | 'OTHER'
export type ReportStatus = 'SUBMITTED' | 'IN_REVIEW' | 'IN_PROGRESS' | 'RESOLVED' | 'REJECTED'
export type Priority = 'LOW' | 'MEDIUM' | 'HIGH' | 'URGENT'
export type VoteType = 'UP' | 'DOWN'

export interface User {
  id: string
  clerkId: string
  email: string
  firstName?: string
  lastName?: string
  imageUrl?: string
  role: UserRole
  district?: string
  createdAt: Date
  updatedAt: Date
}

export interface Report {
  id: string
  title: string
  description: string
  category: ReportCategory
  status: ReportStatus
  priority: Priority
  location: string
  latitude?: number
  longitude?: number
  imageUrl?: string
  videoUrl?: string
  audioUrl?: string
  cost?: number
  duration?: number
  userId: string
  districtId?: string
  createdAt: Date
  updatedAt: Date
  user?: User
  votes?: Vote[]
  comments?: Comment[]
}

export interface Vote {
  id: string
  userId: string
  reportId: string
  type: VoteType
  createdAt: Date
}

export interface Comment {
  id: string
  content: string
  userId: string
  reportId: string
  createdAt: Date
  updatedAt: Date
  user?: User
}

export interface District {
  id: string
  name: string
  state: string
  headId?: string
  createdAt: Date
  updatedAt: Date
}
