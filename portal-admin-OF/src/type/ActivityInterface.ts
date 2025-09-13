export interface Activity {
  id: string
  type: 'course' | 'invitation' | 'user' | 'system'
  action: string
  description: string
  status: 'success' | 'pending' | 'error' | 'completed'
  timestamp: string
  details?: {
    courseName?: string
    email?: string
    userName?: string
    organizationName?: string
  }
}

export type ActivityType = Activity['type']
export type ActivityStatus = Activity['status']
