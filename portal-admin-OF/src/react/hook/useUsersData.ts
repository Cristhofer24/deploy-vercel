import { ListUsersHook } from '@/hooks/ListUserHook'

interface UsersData {
  summaryCards: Array<{
    title: string
    value: number
    subtitle: string
    iconType: 'total' | 'active' | 'inactive'
    bgColor: string
    iconBg: string
    textColor: string
  }>
  users: any[]
  loading: boolean
  error: string | null
}

export function useUsersData(): UsersData {
  const { users, loading, error } = ListUsersHook()

  // Calcular estadísticas
  const totalUsers = users.length
  const activeUsers = users.filter(u => u.active).length
  const inactiveUsers = users.filter(u => !u.active).length

  const summaryCards = [
    {
      title: 'Total Usuarios',
      value: totalUsers,
      subtitle: 'Usuarios registrados',
      iconType: 'total' as const,
      bgColor: 'bg-gray-50',
      iconBg: 'bg-gray-100',
      textColor: 'text-black'
    },
    {
      title: 'Usuarios Activos',
      value: activeUsers,
      subtitle: 'Usuarios activos',
      iconType: 'active' as const,
      bgColor: 'bg-green-50',
      iconBg: 'bg-green-100',
      textColor: 'text-green-600'
    },
    {
      title: 'Usuarios Inactivos',
      value: inactiveUsers,
      subtitle: 'Usuarios inactivos',
      iconType: 'inactive' as const,
      bgColor: 'bg-yellow-50',
      iconBg: 'bg-yellow-100',
      textColor: 'text-yellow-600'
    }
  ]

  return {
    summaryCards,
    users,
    loading,
    error
  }
}
