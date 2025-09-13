import React from 'react'
import { useLocalStorage } from '@/hooks/useLocalStorage'
import { useOrganization } from '@/react/hook/useOrganization'
import { useUsersData } from '@/react/hook/useUsersData'
import HeaderPanelAdmin from '@/react/ui/HeaderPanelAdmin'
import SummaryCard from '@/react/ui/SummaryCard'
import UsersTable from '@/react/ui/UsersTable'
import UserGroupIcon from '@/icons/react/UserGroupIcon'

import EmailIcon from '@/icons/react/EmailIcon'

export default function Users() {
  const { value: organizationId, loading: localStorageLoading } = useLocalStorage<string>('organizationId')
  const { organization, loading: organizationLoading, error: organizationError } = useOrganization(organizationId)
  const { summaryCards, users, loading: usersLoading, error: usersError } = useUsersData()
  
  const loading = localStorageLoading || organizationLoading || usersLoading

  // Función para obtener el icono basado en el tipo
  const getIcon = (iconType: string) => {
    switch (iconType) {
      case 'total':
        return <UserGroupIcon className="w-5 h-5 text-gray-600" />
      case 'active':
        return <UserGroupIcon className="w-5 h-5 text-green-600" />
      case 'inactive':
        return <EmailIcon className="w-5 h-5 text-yellow-600" />
      default:
        return <UserGroupIcon className="w-5 h-5 text-gray-600" />
    }
  }

  return (
    <div className="w-full px-4 sm:px-6 lg:px-8 py-6">
      <HeaderPanelAdmin
        icon={<UserGroupIcon className="w-6 h-6 text-vibrantBlue" />}
        title="Usuarios"
        subtitle="Panel de control de usuarios"
        organization={organization}
        loading={loading}
        error={organizationError}
      />
      
      {/* Mostrar mensaje de error si hay problemas con los datos */}
      {usersError && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
          <p className="text-red-600 text-sm">
            Error al cargar los datos de usuarios: {usersError}
          </p>
        </div>
      )}
      
      {/* Tarjetas de resumen principales */}
      <div className="flex flex-row gap-4 mb-8 overflow-x-auto flex-wrap">
        {summaryCards.map((card, index) => (
          <SummaryCard
            key={index}
            title={card.title}
            value={card.value.toString()}
            subtitle={card.subtitle}
            icon={getIcon(card.iconType)}
            bgColor={card.bgColor}
            iconBg={card.iconBg}
            textColor={card.textColor}
            className="flex-shrink-0 w-48 sm:w-64"
          />
        ))}
      </div>

      {/* Tabla de usuarios */}
      <div className="mb-8">
        <UsersTable
          users={users}
          loading={usersLoading}
          error={usersError}
        />
      </div>
    </div>
  )
}
