import { useSidebar } from './useSidebar'

export const useHeaderClasses = (): string => {
  const { isDesktop } = useSidebar()
  
  // Clase base que siempre se aplica
  const baseClasses = 'header-container header-transition'
  
  // Clase inicial basada en el dispositivo
  // El hook useSidebar se encargará de cambiar las clases dinámicamente
  if (isDesktop) {
    return `${baseClasses} header-desktop-sidebar-open` // Inicia con sidebar abierto en desktop
  }
  
  return `${baseClasses} header-mobile` // En mobile siempre full width
}
