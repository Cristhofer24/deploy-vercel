import { useState, useEffect } from 'react'
import { organizationAdminService } from '@/services/OrganizationAdminServices'
import type { OrganizationAdminResponseDTO } from '@/interfaces/OrganizationAdminsInterface'

export interface UseOrganizationsReturn {
  organizations: OrganizationAdminResponseDTO[]
  loading: boolean
  error: string | null
  searchTerm: string
  setSearchTerm: (term: string) => void
  filteredOrganizations: OrganizationAdminResponseDTO[]
  totalOrganizations: number
  activeOrganizations: number
  inactiveOrganizations: number
  loadOrganizations: () => Promise<void>
  updateOrganization: (updatedOrganization: OrganizationAdminResponseDTO) => void
}

export const useOrganizations = (): UseOrganizationsReturn => {
  const [organizations, setOrganizations] = useState<OrganizationAdminResponseDTO[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchTerm, setSearchTerm] = useState('')

  const loadOrganizations = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await organizationAdminService.getAllOrganizations()
      
      if (response.data) {
        setOrganizations(response.data)
      } else if (response.error) {
        setError(response.error.message || 'Error al cargar las organizaciones')
      }
    } catch (error) {
      setError('Error de conexión al cargar las organizaciones')
    } finally {
      setLoading(false)
    }
  }

  const updateOrganization = (updatedOrganization: OrganizationAdminResponseDTO) => {
    setOrganizations(prev => 
      prev.map(org => 
        org.adminId === updatedOrganization.adminId 
          ? updatedOrganization 
          : org
      )
    )
  }

  const filteredOrganizations = organizations.filter(org =>
    org.nameOrganization.toLowerCase().includes(searchTerm.toLowerCase())
  )

  const totalOrganizations = organizations.length
  const activeOrganizations = organizations.filter(org => org.active).length
  const inactiveOrganizations = organizations.filter(org => !org.active).length

  useEffect(() => {
    loadOrganizations()
  }, [])

  return {
    organizations,
    loading,
    error,
    searchTerm,
    setSearchTerm,
    filteredOrganizations,
    totalOrganizations,
    activeOrganizations,
    inactiveOrganizations,
    loadOrganizations,
    updateOrganization
  }
}
