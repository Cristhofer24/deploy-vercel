import React from 'react'
import type { OrganizationAdminResponseDTO } from '@/interfaces/OrganizationAdminsInterface'
import { useOrganizationForm } from '@/react/hook/useOrganizationForm'
import { ModalHeader } from '@/react/ui/ModalHeader'
import { ModalFooter } from '@/react/ui/ModalFooter'
import { OrganizationInfoSection } from '@/react/sections/Organization/OrganizationInfoSection'
import { OrganizationFormSection } from '@/react/sections/Organization/OrganizationFormSection'

interface OrganizationModalProps {
  isOpen: boolean
  onClose: () => void
  organization: OrganizationAdminResponseDTO | null
  onOrganizationUpdate?: (updatedOrganization: OrganizationAdminResponseDTO) => void
}

export default function OrganizationModal({ 
  isOpen, 
  onClose, 
  organization, 
  onOrganizationUpdate 
}: OrganizationModalProps) {
  const {
    isEditing,
    isLoading,
    localActive,
    formData,
    setIsEditing,
    handleInputChange,
    handleSave,
    handleCancel
  } = useOrganizationForm({ organization, onOrganizationUpdate, isOpen })

  if (!isOpen || !organization) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <ModalHeader
          title={isEditing ? 'Editar Organización' : 'Información de la Organización'}
          isEditing={isEditing}
          onEdit={() => setIsEditing(true)}
          onClose={onClose}
        />

        <div className="p-6">
          {isEditing ? (
            <OrganizationFormSection
              formData={formData}
              onInputChange={handleInputChange}
            />
          ) : (
            <OrganizationInfoSection
              organization={organization}
              localActive={localActive}
            />
          )}
        </div>

        <ModalFooter
          isVisible={isEditing}
          isLoading={isLoading}
          onCancel={handleCancel}
          onSave={handleSave}
        />
      </div>
    </div>
  )
}
