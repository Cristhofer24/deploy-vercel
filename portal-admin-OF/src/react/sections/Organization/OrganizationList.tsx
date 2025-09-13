import React, { useState } from 'react'
import type { OrganizationAdminResponseDTO } from '@/interfaces/OrganizationAdminsInterface'
import { organizationAdminService } from '@/services/OrganizationAdminServices'
import OrganizationModal from '@/react/ui/OrganizationModal'
import InfoIcon from '@/icons/react/InfoIcon'

export interface OrganizationListProps {
  organizations: OrganizationAdminResponseDTO[]
  searchTerm: string
  onOrganizationUpdate?: (updatedOrganization: OrganizationAdminResponseDTO) => void
}

export const OrganizationList: React.FC<OrganizationListProps> = ({
  organizations,
  searchTerm,
  onOrganizationUpdate
}) => {
  const filteredOrganizations = organizations.filter(org =>
    org.nameOrganization.toLowerCase().includes(searchTerm.toLowerCase())
  )

  if (filteredOrganizations.length === 0) {
    return (
      <div className="text-center py-8">
        <div className="text-gray-400 mb-4">
          <svg className="h-12 w-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
          </svg>
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2">
          {searchTerm ? 'No se encontraron organizaciones' : 'No hay organizaciones'}
        </h3>
        <p className="text-gray-500">
          {searchTerm ? 'Intenta con otro término de búsqueda' : 'Crea tu primera organización'}
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {filteredOrganizations.map((org) => (
        <OrganizationCard 
          key={org.organizationId} 
          organization={org}
          onOrganizationUpdate={onOrganizationUpdate}
        />
      ))}
    </div>
  )
}

interface OrganizationCardProps {
  organization: OrganizationAdminResponseDTO
  onOrganizationUpdate?: (updatedOrganization: OrganizationAdminResponseDTO) => void
}

const OrganizationCard: React.FC<OrganizationCardProps> = ({ organization, onOrganizationUpdate }) => {
  const [isLoading, setIsLoading] = useState(false)
  const [localActive, setLocalActive] = useState(organization.active)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Actualizar el estado local cuando cambie la prop
  React.useEffect(() => {
    setLocalActive(organization.active)
  }, [organization.active])

  const handleToggleStatus = async () => {
    if (isLoading) return
    
    // Actualización optimista - cambiar inmediatamente el estado visual
    const newActiveState = !localActive
    setLocalActive(newActiveState)
    
    setIsLoading(true)
    try {
      let response
      if (localActive) {
        // Si está activa, desactivar
        response = await organizationAdminService.deactivateOrganization(organization.adminId)
      } else {
        // Si está inactiva, activar
        response = await organizationAdminService.activateOrganization(organization.adminId)
      }
      
      if (response.data && onOrganizationUpdate) {
        onOrganizationUpdate(response.data)
      } else if (response.error) {
        console.error('Error del servidor:', response.error.message)
        // Revertir el estado si hay error
        setLocalActive(organization.active)
        // Aquí podrías mostrar un toast de error
      }
    } catch (error) {
      console.error('Error al cambiar el estado de la organización:', error)
      // Revertir el estado si hay error
      setLocalActive(organization.active)
      // Aquí podrías mostrar un toast de error
    } finally {
      setIsLoading(false)
    }
  }
  return (
    <div className="p-4 rounded-lg border bg-white border-gray-200 hover:bg-gray-50 transition-all">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-gray-100 rounded-lg">
            <svg className="h-5 w-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
            </svg>
          </div>
          <div>
            <div className="flex items-center space-x-2">
              <h3 className="font-medium text-gray-900">{organization.nameOrganization}</h3>
              <span className={`px-2 py-1 text-xs font-medium text-white rounded-full ${
                localActive ? 'bg-green-600' : 'bg-gray-600'
              }`}>
              {localActive ? 'Activa' : 'Inactiva'}
              </span>
            </div>
            <p className="text-sm text-gray-500 mt-1">
              {organization.addressOrganization}
            </p>
            <div className="flex space-x-4 text-xs text-gray-400 mt-2">
              <span>{organization.phoneOrganization}</span>
              <span>{organization.emailOrganization}</span>
              <span>ID: {organization.organizationId.slice(0, 8)}...</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          {/* Botón Ver Información */}
          <button
            onClick={() => setIsModalOpen(true)}
            className="px-3 py-1 text-sm font-medium text-blue-600 bg-blue-50 rounded-lg hover:bg-blue-100 transition-colors"
          >
         <InfoIcon className="w-5 h-5 text-blue-600/50" />
          </button>
          
          {/* Switch de activación */}
          <div 
            className="relative inline-block w-10 h-6 cursor-pointer"
            onClick={handleToggleStatus}
          >
            <input
              type="checkbox"
              className="sr-only"
              checked={localActive}
              readOnly
              disabled={isLoading}
            />
            <div 
              className={`w-10 h-6 rounded-full shadow-inner transition-colors ${
                localActive ? 'bg-green-500' : 'bg-gray-200'
              } ${isLoading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
            ></div>
            <div 
              className={`absolute w-4 h-4 bg-white rounded-full shadow top-1 transition-transform ${
                localActive ? 'translate-x-4' : 'translate-x-1'
              } ${isLoading ? 'opacity-50' : ''}`}
            ></div>
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-3 h-3 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Modal de información */}
      <OrganizationModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        organization={{
          ...organization,
          active: localActive
        }}
        onOrganizationUpdate={onOrganizationUpdate}
      />
    </div>
  )
}
