import type { ProjectMember } from "@/components/project/utils"

export interface ProjectSummary {
  id: string
  title: string
  category?: string
  admins?: { id: string }[]
}

export interface GroupSummary {
  id: string
  name: string
  type: string
  startDate: string
  endDate?: string | null
}

export interface TicketStatusUpdate {
  ticketId: string
  status: string
  reasonBlocked?: string
  reasonReopen?: string
}

export type Assignee = ProjectMember & { displayName: string; designationLabel: string }

export interface ChatMessage {
  id: string
  text: string
  userId: string
  user: ProjectMember
  createdAt: string
  isStarred: boolean
  discussionGroupId?: string | null
}

export interface ActivityPage {
  activityLogs: {
    id: string
    project?: ProjectSummary | null
    description: string
    createdAt: string
    user: ProjectMember
  }[]
  nextPage: number | null
}

export interface RequestError extends Error {
  response?: { status?: number; data?: { error?: string; message?: string } }
}
