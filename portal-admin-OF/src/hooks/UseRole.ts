import { useState, useEffect } from 'react'

export const useRole = () => {
  const [role, setRole] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Get role from localStorage or API
    const storedRole = localStorage.getItem('userRole')
    if (storedRole) {
      setRole(storedRole)
    }
    setLoading(false)
  }, [])

  const updateRole = (newRole: string) => {
    setRole(newRole)
    localStorage.setItem('userRole', newRole)
  }

  const clearRole = () => {
    setRole(null)
    localStorage.removeItem('userRole')
  }

  return {
    role,
    loading,
    updateRole,
    clearRole,
  }
} 