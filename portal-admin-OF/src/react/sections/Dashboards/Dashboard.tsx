import React from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { useOrganization } from '@/react/hook/useOrganization'
import { useDashboardData } from '@/react/hook/useDashboardData'
import { useDashboardErrors } from '@/react/hook/useDashboardErrors'
import HeaderPanelAdmin from '../../ui/HeaderPanelAdmin'
import SummaryCard from '../../ui/SummaryCard'
import DashboardIcon from '@/react/icons/DashboardIcon'
import UserGroupIcon from '@/icons/react/UserGroupIcon'
import BookIcon from '@/icons/react/BookIcon'
import EmailIcon from '@/icons/react/EmailIcon'
import InvitationsLog from '../../widgets/dashboard/InvitationsLog'
import UsersLog from '../../widgets/dashboard/UsersLog'
import CoursesLog from '../../widgets/dashboard/CoursesLog'
import CurrentActivity from '../../widgets/dashboard/CurrentActivity'

export default function Dashboard() {
  const { value: organizationId, loading: localStorageLoading } = useLocalStorage<string>('organizationId')
  const { organization, loading: organizationLoading, error: organizationError } = useOrganization(organizationId)
  
  // Hook para datos del dashboard
  const { summaryCards, loading: dataLoading, errors } = useDashboardData()
  
  // Hook para manejo de errores
  const { hasErrors, errorMessage, showErrorBanner } = useDashboardErrors({
    organizationError,
    usersError: errors.usersError,
    invitationsError: errors.invitationsError,
    coursesError: errors.coursesError
  })
  
  const loading = localStorageLoading || organizationLoading || dataLoading

  // Función para obtener el icono basado en el tipo
  const getIcon = (iconType: string) => {
    switch (iconType) {
      case 'users':
        return <UserGroupIcon className="w-5 h-5 text-gray-600" />
      case 'courses':
        return <BookIcon className="w-5 h-5 text-green-600" />
      case 'invitations':
        return <EmailIcon className="w-5 h-5 text-blue-600" />
      case 'pending':
        return <EmailIcon className="w-5 h-5 text-orange-600" />
      default:
        return <UserGroupIcon className="w-5 h-5 text-gray-600" />
    }
  }

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6">
      <HeaderPanelAdmin
        icon={<DashboardIcon className="w-6 h-6 text-vibrantBlue" />}
        title="Dashboard"
        subtitle="Panel de control Administrativo"
        organization={organization}
        loading={loading}
        error={organizationError}
      />
      
      {/* Mostrar mensaje de error si hay problemas con los datos */}
      {showErrorBanner && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600 text-sm">
            Error al cargar algunos datos: {errorMessage}
          </p>
        </div>
      )}
      
      {/* Tarjetas de resumen principales */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {summaryCards.map((card, index) => (
          <SummaryCard
            key={index}
            title={card.title}
            value={card.value}
            subtitle={card.subtitle}
            icon={getIcon(card.iconType)}
            bgColor={card.bgColor}
            iconBg={card.iconBg}
            textColor={card.textColor}
          />
        ))}
      </div>

      {/* Sección de Invitaciones */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Invitaciones</h2>
        <InvitationsLog />
      </div>

      {/* Sección de Usuarios */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Usuarios</h2>
        <UsersLog />
      </div>

      {/* Sección de Cursos */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Cursos</h2>
        <CoursesLog />
      </div>

      {/* Sección de Actividad Actual */}
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Actividad Actual</h2>
        <CurrentActivity />
      </div>
    </div>
  )
}
