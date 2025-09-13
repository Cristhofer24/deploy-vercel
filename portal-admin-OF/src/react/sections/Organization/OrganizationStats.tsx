import React from 'react'
import { StatCard } from '@/react/ui/StatCard'
import type { OrganizationAdminResponseDTO } from '@/interfaces/OrganizationAdminsInterface'
import OrganizationIcon from '@/icons/react/OrganizationIcon'
import SuccesIcon from '@/icons/react/SuccenIcon'
import ErrorIcon from '@/icons/react/ErrorIcon'

export interface OrganizationStatsProps {
  organizations: OrganizationAdminResponseDTO[]
}

export const OrganizationStats: React.FC<OrganizationStatsProps> = ({
  organizations
}) => {
  // Calcular estadísticas en tiempo real basándose en el campo active
  const totalOrganizations = organizations.length
  const activeOrganizations = organizations.filter(org => org.active).length
  const inactiveOrganizations = organizations.filter(org => !org.active).length

  return (
    <div className="grid grid-cols-3 gap-6 mb-8">
      <StatCard
        title="Total de Organizaciones"
        value={totalOrganizations}
        color="blue"
        icon={
          <OrganizationIcon
            className="w-5 h-5"
          />
        }
      />

      <StatCard
        title="Organizaciones Activas"
        value={activeOrganizations}
        color="green"
        icon={
          <SuccesIcon className="w-5 h-5" />
        }
      />

      <StatCard
        title="Organizaciones Inactivas"
        value={inactiveOrganizations}
        color="red"
        icon={
          <ErrorIcon className="w-5 h-5" />
        }
      />
    </div>
  )
}
