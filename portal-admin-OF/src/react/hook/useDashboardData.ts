import { ListUsersHook } from '@/hooks/ListUserHook'
import UseInvitations from '@/hooks/UseInvitations'
import useCourses from '@/hooks/UseLoadCourse'

interface DashboardData {
  summaryCards: Array<{
    title: string
    value: string
    subtitle: string
    iconType: 'users' | 'courses' | 'invitations' | 'pending'
    bgColor: string
    iconBg: string
    textColor: string
  }>
  loading: boolean
  errors: {
    usersError: string | null
    invitationsError: string | null
    coursesError: string | null
  }
}

export function useDashboardData(): DashboardData {
  // Hooks para obtener datos reales
  const { users, loading: usersLoading, error: usersError } = ListUsersHook()
  const { statusCount, loading: invitationsLoading, error: invitationsError } = UseInvitations()
  const { courses, loading: coursesLoading, error: coursesError } = useCourses()
  
  const loading = usersLoading || invitationsLoading || coursesLoading

  // Calcular datos reales
  const totalUsers = users.length
  const activeUsers = users.filter(u => u.active).length
  const totalCourses = courses.length
  const activeCourses = courses.filter(c => c.active !== false).length
  const totalInvitations = statusCount.PENDING + statusCount.SENT + statusCount.ERROR + statusCount.EXPIRED
  const pendingInvitations = statusCount.PENDING

  // Datos reales para las tarjetas principales
  const summaryCards = [
    {
      title: 'Total Usuarios',
      value: totalUsers.toString(),
      subtitle: `${activeUsers} activos`,
      iconType: 'users' as const,
      bgColor: 'bg-gray-50',
      iconBg: 'bg-gray-100',
      textColor: 'text-black'
    },
    {
      title: 'Cursos Activos',
      value: activeCourses.toString(),
      subtitle: `${totalCourses} total`,
      iconType: 'courses' as const,
      bgColor: 'bg-green-50',
      iconBg: 'bg-green-100',
      textColor: 'text-green-600'
    },
    {
      title: 'Total Invitaciones',
      value: totalInvitations.toString(),
      subtitle: 'Invitaciones enviadas',
      iconType: 'invitations' as const,
      bgColor: 'bg-blue-50',
      iconBg: 'bg-blue-100',
      textColor: 'text-blue-600'
    },
    {
      title: 'Invitaciones Pendientes',
      value: pendingInvitations.toString(),
      subtitle: 'Por procesar',
      iconType: 'pending' as const,
      bgColor: 'bg-orange-50',
      iconBg: 'bg-orange-100',
      textColor: 'text-orange-600'
    }
  ]

  return {
    summaryCards,
    loading,
    errors: {
      usersError,
      invitationsError,
      coursesError
    }
  }
}
