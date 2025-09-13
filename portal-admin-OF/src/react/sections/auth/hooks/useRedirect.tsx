import { useState, useEffect } from 'react'

export function useRedirect(initial = false) {
  const [shouldRedirect, setShouldRedirect] = useState(initial)

  useEffect(() => {
    if (shouldRedirect) {
      // Perform redirect logic here
      setShouldRedirect(false)
    }
  }, [shouldRedirect])

  const triggerRedirect = () => {
    setShouldRedirect(true)
  }

  return {
    shouldRedirect,
    triggerRedirect,
  }
}
