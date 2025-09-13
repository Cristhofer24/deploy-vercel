import { useState, useEffect } from 'react'
import type { OrganizationAdminResponseDTO } from '@/interfaces/OrganizationAdminsInterface'
import { organizationAdminService } from '@/services/OrganizationAdminServices'

interface UseOrganizationFormProps {
  organization: OrganizationAdminResponseDTO | null
  onOrganizationUpdate?: (updatedOrganization: OrganizationAdminResponseDTO) => void
  isOpen: boolean
}

export const useOrganizationForm = ({ organization, onOrganizationUpdate, isOpen }: UseOrganizationFormProps) => {
  const [isEditing, setIsEditing] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [localActive, setLocalActive] = useState(organization?.active ?? false)
  const [formData, setFormData] = useState({
    nameOrganization: '',
    addressOrganization: '',
    phoneOrganization: '',
    emailOrganization: '',
    adminEmail: '',
    adminPassword: ''
  })

  // Actualizar formData y estado local cuando cambie la organización
  useEffect(() => {
    if (organization) {
      setFormData({
        nameOrganization: organization.nameOrganization || '',
        addressOrganization: organization.addressOrganization || '',
        phoneOrganization: organization.phoneOrganization || '',
        emailOrganization: organization.emailOrganization || '',
        adminEmail: organization.adminEmail || '',
        adminPassword: ''
      })
      setLocalActive(organization.active)
    }
  }, [organization])

  // Resetear estado de edición cuando se cierre el modal
  useEffect(() => {
    if (!isOpen) {
      setIsEditing(false)
    }
  }, [isOpen])

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSave = async () => {
    if (!organization) return

    setIsLoading(true)
    try {
      const response = await organizationAdminService.updateOrganization(
        organization.adminId,
        formData
      )

      if (response.data && onOrganizationUpdate) {
        onOrganizationUpdate(response.data)
        setIsEditing(false)
      } else if (response.error) {
        console.error('Error al actualizar la organización:', response.error.message)
        alert('Error al actualizar la organización')
      }
    } catch (error) {
      console.error('Error al actualizar la organización:', error)
      alert('Error al actualizar la organización')
    } finally {
      setIsLoading(false)
    }
  }

  const handleCancel = () => {
    if (organization) {
      setFormData({
        nameOrganization: organization.nameOrganization || '',
        addressOrganization: organization.addressOrganization || '',
        phoneOrganization: organization.phoneOrganization || '',
        emailOrganization: organization.emailOrganization || '',
        adminEmail: organization.adminEmail || '',
        adminPassword: ''
      })
    }
    setIsEditing(false)
  }

  return {
    isEditing,
    isLoading,
    localActive,
    formData,
    setIsEditing,
    handleInputChange,
    handleSave,
    handleCancel
  }
}
