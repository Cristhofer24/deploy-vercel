import React from 'react'
import type { OrganizationAdminResponseDTO } from '@/interfaces/OrganizationAdminsInterface'

interface OrganizationInfoSectionProps {
  organization: OrganizationAdminResponseDTO
  localActive: boolean
}

export const OrganizationInfoSection: React.FC<OrganizationInfoSectionProps> = ({
  organization,
  localActive
}) => {
  return (
    <div className="space-y-6">
      {/* Estado de la organización */}
      <div className="flex items-center space-x-4">
        <span className="text-sm font-medium text-gray-700">Estado:</span>
        <span className={`px-3 py-1 text-sm font-medium text-white rounded-full ${
          localActive ? 'bg-green-600' : 'bg-gray-600'
        }`}>
          {localActive ? 'Activa' : 'Inactiva'}
        </span>
      </div>

      {/* Información de la organización */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nombre de la Organización
          </label>
          <p className="text-gray-900">{organization.nameOrganization}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Teléfono
          </label>
          <p className="text-gray-900">{organization.phoneOrganization}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email de la Organización
          </label>
          <p className="text-gray-900">{organization.emailOrganization}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email del Administrador
          </label>
          <p className="text-gray-900">{organization.adminEmail}</p>
        </div>
      </div>

      {/* Dirección */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Dirección
        </label>
        <p className="text-gray-900">{organization.addressOrganization}</p>
      </div>

      {/* Información adicional */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            ID de la Organización
          </label>
          <p className="text-sm text-gray-600 font-mono">{organization.organizationId}</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            ID del Administrador
          </label>
          <p className="text-sm text-gray-600 font-mono">{organization.adminId}</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Rol del Administrador
          </label>
          <p className="text-sm text-gray-600">{organization.adminRole}</p>
        </div>
      </div>
    </div>
  )
}
