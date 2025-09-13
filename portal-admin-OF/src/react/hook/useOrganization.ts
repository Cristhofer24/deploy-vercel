import { useState, useEffect } from 'react'
import { organizationAdminService } from '@/services/OrganizationAdminServices'
import type { OrganizationAdminResponseDTO } from '@/interfaces/OrganizationAdminsInterface'

interface UseOrganizationReturn {
  organization: OrganizationAdminResponseDTO | null
  loading: boolean
  error: string | null
  refetch: () => void
}

export function useOrganization(organizationId: string | null): UseOrganizationReturn {
  const [organization, setOrganization] = useState<OrganizationAdminResponseDTO | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  const fetchOrganization = async () => {
    try {
      // Verificar si estamos en el cliente
      if (typeof window === 'undefined') {
        setLoading(false)
        return
      }

      if (!organizationId) {
        console.warn('No organizationId found')
        setError('No se encontró ID de organización')
        setLoading(false)
        return
      }

      console.log('Fetching organization with ID:', organizationId)
      
      const { data, error: fetchError } = await organizationAdminService.getOrganizationWithId(organizationId)
      
      if (fetchError) {
        console.error('Error fetching organization:', fetchError)
        setError(`Error: ${fetchError.message || 'Error al cargar la organización'}`)
      } else if (data) {
        console.log('Organization data received:', data)
        
        // La respuesta viene como array, extraer el primer elemento
        if (Array.isArray(data) && data.length > 0) {
          setOrganization(data[0])
          console.log('Organization set from array:', data[0])
        } else if (data && typeof data === 'object' && !Array.isArray(data)) {
          // Si viene como objeto directo
          setOrganization(data as OrganizationAdminResponseDTO)
          console.log('Organization set from object:', data)
        } else {
          setError('Formato de datos de organización no válido')
        }
      } else {
        setError('No se recibieron datos de la organización')
      }
    } catch (err: any) {
      console.error('Unexpected error:', err)
      setError(`Error inesperado: ${err.message || 'Error desconocido'}`)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Solo ejecutar si tenemos organizationId
    if (!organizationId) {
      setLoading(false)
      return
    }

    // Pequeño delay para evitar problemas de hidratación
    const timer = setTimeout(() => {
      fetchOrganization()
    }, 100)

    return () => clearTimeout(timer)
  }, [organizationId])

  const refetch = () => {
    setLoading(true)
    setError(null)
    fetchOrganization()
  }

  return {
    organization,
    loading,
    error,
    refetch
  }
}
