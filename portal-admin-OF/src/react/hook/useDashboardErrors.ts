interface UseDashboardErrorsProps {
  organizationError: string | null
  usersError: string | null
  invitationsError: string | null
  coursesError: string | null
}

interface UseDashboardErrorsReturn {
  hasErrors: boolean
  errorMessage: string | null
  showErrorBanner: boolean
}

export function useDashboardErrors({
  organizationError,
  usersError,
  invitationsError,
  coursesError
}: UseDashboardErrorsProps): UseDashboardErrorsReturn {
  const hasErrors = !!(organizationError || usersError || invitationsError || coursesError)
  
  // Priorizar errores de organización sobre otros errores
  const errorMessage = organizationError || usersError || invitationsError || coursesError
  
  // Mostrar banner de error solo si hay errores que no sean de organización
  const showErrorBanner = !!(usersError || invitationsError || coursesError)

  return {
    hasErrors,
    errorMessage,
    showErrorBanner
  }
}
