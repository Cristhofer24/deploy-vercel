import { useState, useEffect } from 'react'

interface UseLocalStorageReturn<T> {
  value: T | null
  setValue: (value: T | null) => void
  loading: boolean
}

export function useLocalStorage<T>(key: string): UseLocalStorageReturn<T> {
  const [value, setValue] = useState<T | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    try {
      // Verificar si estamos en el cliente
      if (typeof window === 'undefined') {
        setLoading(false)
        return
      }

      const item = window.localStorage.getItem(key)
      if (item) {
        try {
          // Intentar parsear como JSON primero
          setValue(JSON.parse(item))
        } catch {
          // Si falla, usar como string directo
          setValue(item as T)
        }
      }
    } catch (error) {
      console.error(`Error reading localStorage key "${key}":`, error)
    } finally {
      setLoading(false)
    }
  }, [key])

  const updateValue = (newValue: T | null) => {
    try {
      if (typeof window === 'undefined') {
        return
      }

      if (newValue === null) {
        window.localStorage.removeItem(key)
      } else {
        // Si es un string, guardarlo directamente, si no, stringify
        if (typeof newValue === 'string') {
          window.localStorage.setItem(key, newValue)
        } else {
          window.localStorage.setItem(key, JSON.stringify(newValue))
        }
      }
      setValue(newValue)
    } catch (error) {
      console.error(`Error setting localStorage key "${key}":`, error)
    }
  }

  return {
    value,
    setValue: updateValue,
    loading
  }
}
