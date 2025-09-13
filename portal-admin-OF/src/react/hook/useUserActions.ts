import { useState } from 'react'
import { ListUser } from '@/services/UserServices'

interface UseUserActionsReturn {
  isUpdating: boolean
  updateError: string | null
  activateUser: (userId: string) => Promise<void>
  deactivateUser: (userId: string) => Promise<void>
}

export function useUserActions(): UseUserActionsReturn {
  const [isUpdating, setIsUpdating] = useState(false)
  const [updateError, setUpdateError] = useState<string | null>(null)
  
  const userService = new ListUser()

  const activateUser = async (userId: string): Promise<void> => {
    setIsUpdating(true)
    setUpdateError(null)
    
    try {
      await userService.activateUser(userId)
    } catch (error) {
      setUpdateError('Error al activar el usuario')
      throw error
    } finally {
      setIsUpdating(false)
    }
  }

  const deactivateUser = async (userId: string): Promise<void> => {
    setIsUpdating(true)
    setUpdateError(null)
    
    try {
      await userService.deactivateUser(userId)
    } catch (error) {
      setUpdateError('Error al desactivar el usuario')
      throw error
    } finally {
      setIsUpdating(false)
    }
  }

  return {
    isUpdating,
    updateError,
    activateUser,
    deactivateUser
  }
}
