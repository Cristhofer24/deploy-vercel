import { useMemo } from 'react'
import useCourses from './UseLoadCourse'
import UseInvitations from './UseInvitations'
import type { Activity } from '@/type/ActivityInterface'

export default function useRecentActivities() {
  const { courses, loading: coursesLoading, error: coursesError } = useCourses()
  const { invitations, loading: invitationsLoading, error: invitationsError } = UseInvitations()

  const activities = useMemo(() => {
    const allActivities: Activity[] = []

    // Rango de HOY en hora local
    const now = new Date()
    const startOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 0, 0, 0, 0)
    const endOfToday = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59, 999)

    const isToday = (iso?: string) => {
      if (!iso) return false
      const d = new Date(iso)
      return d >= startOfToday && d <= endOfToday
    }

    // Convertir cursos a actividades (usar timestamps REALES)
    courses.forEach(course => {
      const timestamp = course.createdAt || (course as any).updatedAt || null
      if (!timestamp || !isToday(timestamp)) return

      const isActive = (course as any).active === true ? true : course.active === true

      allActivities.push({
        id: `course-${course.courseId || course.codeCourse}`,
        type: 'course',
        action: 'Curso registrado',
        description: `Se registró el curso "${course.nameCourse}"`,
        status: isActive ? 'success' : 'pending',
        timestamp,
        details: {
          courseName: course.nameCourse,
          organizationName: 'Organización'
        }
      })
    })

    // Convertir invitaciones a actividades (usar timestamps REALES si existen)
    invitations.forEach(invitation => {
      const createdAt = (invitation as any).createdAt as string | undefined
      const updatedAt = (invitation as any).updatedAt as string | undefined
      const sentAt = (invitation as any).sentAt as string | undefined
      const acceptedAt = (invitation as any).acceptedAt as string | undefined

      let action = 'Invitación creada'
      let status: Activity['status'] = 'pending'
      let timestamp: string | undefined = createdAt || updatedAt

      switch (invitation.status?.toUpperCase()) {
        case 'SENT':
          action = 'Invitación enviada'
          status = 'success'
          timestamp = sentAt || timestamp
          break
        case 'ACCEPTED':
          action = 'Invitación aceptada'
          status = 'completed'
          timestamp = acceptedAt || timestamp
          break
        case 'ERROR':
          action = 'Error en invitación'
          status = 'error'
          // mantener timestamp más cercano disponible
          break
        case 'PENDING':
        default:
          action = 'Invitación pendiente'
          status = 'pending'
          break
      }

      if (!timestamp || !isToday(timestamp)) return

      allActivities.push({
        id: `invitation-${invitation.invitationId}`,
        type: 'invitation',
        action,
        description: `${action} para ${invitation.email}`,
        status,
        timestamp,
        details: {
          email: invitation.email,
          organizationName: 'Organización'
        }
      })
    })

    // Ordenar por timestamp (más recientes primero)
    return allActivities.sort((a, b) =>
      new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    )
  }, [courses, invitations])

  return {
    activities,
    loading: coursesLoading || invitationsLoading,
    error: coursesError || invitationsError
  }
}
