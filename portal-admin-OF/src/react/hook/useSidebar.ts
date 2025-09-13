import { useState, useEffect, useCallback } from 'react'

export const useSidebar = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [isDesktop, setIsDesktop] = useState(false)

  const closeSidebar = useCallback(() => {
    const sidebar = document.getElementById('default-sidebar')
    const overlay = document.getElementById('sidebar-overlay')
    const mainContent = document.querySelector('.main-content')
    const header = document.querySelector('[data-header]')

    if (sidebar) {
      // Ocultar completamente el sidebar en lugar de solo transladarlo
      sidebar.classList.remove('sidebar-visible', 'translate-x-0', 'sm:translate-x-0')
      sidebar.classList.add('sidebar-hidden', '-translate-x-full')
    }
    if (overlay) {
      overlay.classList.add('hidden')
    }
    if (mainContent) {
      // El main content ocupa todo el ancho sin restricciones
      mainContent.classList.remove('main-content-sidebar-open', 'sm:ml-64', 'ml-64')
      mainContent.classList.add('main-content-full', 'ml-0')
    }
    if (header) {
      // El header ocupa todo el ancho sin restricciones
      header.classList.remove('header-desktop-sidebar-open', 'header-sidebar-open')
      header.classList.add('header-desktop', 'header-sidebar-closed')

      // Forzar la reanimación del header
      const headerContent = header.querySelector('.header-fade-in') as HTMLElement
      if (headerContent) {
        headerContent.classList.remove('header-fade-in')
        // Forzar reflow
        void headerContent.offsetWidth
        headerContent.classList.add('header-fade-in')
      }
    }

    // Actualizar el estado después de manipular el DOM
    setSidebarOpen(false)
    console.log('Sidebar closed, sidebarOpen should be false:', false)
  }, [])

  const openSidebar = useCallback(() => {
    const sidebar = document.getElementById('default-sidebar')
    const mainContent = document.querySelector('.main-content')
    const overlay = document.getElementById('sidebar-overlay')
    const header = document.querySelector('[data-header]')
    const isDesktop = window.innerWidth >= 1024

    if (!sidebar) return

    // Mostrar completamente el sidebar
    sidebar.classList.remove('sidebar-hidden', '-translate-x-full')
    if (isDesktop) {
      sidebar.classList.add('sidebar-visible', 'sm:translate-x-0')
      if (mainContent) {
        // En desktop, cuando se abre el sidebar, el main content se desplaza
        mainContent.classList.remove('main-content-full', 'ml-0')
        mainContent.classList.add('main-content-sidebar-open', 'sm:ml-64')
      }
      if (header) {
        // Actualizar las clases del header para que deje espacio al sidebar
        header.classList.remove('header-desktop', 'header-sidebar-closed')
        header.classList.add('header-desktop-sidebar-open', 'header-sidebar-open')

        // Forzar la reanimación del header
        const headerContent = header.querySelector('.header-fade-in') as HTMLElement
        if (headerContent) {
          headerContent.classList.remove('header-fade-in')
          // Forzar reflow
          void headerContent.offsetWidth
          headerContent.classList.add('header-fade-in')
        }
      }
      if (overlay) overlay.classList.add('hidden')
    } else {
      sidebar.classList.add('sidebar-visible', 'translate-x-0')
      if (overlay) overlay.classList.remove('hidden')
      // En mobile, el main content no se mueve, solo se muestra el overlay
    }

    // Actualizar el estado después de manipular el DOM
    setSidebarOpen(true)
    console.log('Sidebar opened, sidebarOpen should be true:', true)
  }, [])

  const toggleSidebar = useCallback(() => {
    if (sidebarOpen) {
      closeSidebar()
    } else {
      openSidebar()
    }
  }, [sidebarOpen, closeSidebar, openSidebar])

  // Efecto para inicialización y manejo de cambios de tamaño de ventana
  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth >= 1024
      const sidebar = document.getElementById('default-sidebar')
      const mainContent = document.querySelector('.main-content')
      const header = document.querySelector('[data-header]')
      
      setIsDesktop(desktop)
      
      if (desktop) {
        // En desktop, el sidebar inicia abierto por defecto
        setSidebarOpen(true)
        if (sidebar) {
          sidebar.classList.remove('sidebar-hidden', '-translate-x-full')
          sidebar.classList.add('sidebar-visible', 'sm:translate-x-0')
        }
        if (mainContent) {
          mainContent.classList.remove('main-content-full', 'ml-0')
          mainContent.classList.add('main-content-sidebar-open', 'sm:ml-64')
        }
        if (header) {
          // En desktop, el header inicia con espacio para el sidebar
          header.classList.remove('header-desktop', 'header-sidebar-closed')
          header.classList.add('header-desktop-sidebar-open', 'header-sidebar-open')

          // Aplicar animación inicial
          const headerContent = header.querySelector('.header-fade-in') as HTMLElement
          if (headerContent) {
            headerContent.classList.add('header-fade-in')
          }
        }
      } else {
        // En mobile, el sidebar inicia cerrado
        setSidebarOpen(false)
        if (sidebar) {
          sidebar.classList.remove('sidebar-visible', 'sm:translate-x-0')
          sidebar.classList.add('sidebar-hidden', '-translate-x-full')
        }
        if (mainContent) {
          mainContent.classList.remove('main-content-sidebar-open', 'sm:ml-64', 'ml-64')
          mainContent.classList.add('main-content-full', 'ml-0')
        }
        if (header) {
          // En mobile, el header siempre ocupa todo el ancho
          header.classList.remove('header-desktop-sidebar-open', 'header-sidebar-open')
          header.classList.add('header-mobile', 'header-sidebar-closed')

          // Aplicar animación inicial
          const headerContent = header.querySelector('.header-fade-in') as HTMLElement
          if (headerContent) {
            headerContent.classList.add('header-fade-in')
          }
        }
      }
    }

    // Ejecutar al montar
    handleResize()

    // Escuchar cambios de tamaño de ventana
    window.addEventListener('resize', handleResize)
    
    return () => {
      window.removeEventListener('resize', handleResize)
    }
  }, [])

  return {
    sidebarOpen,
    isDesktop,
    closeSidebar,
    openSidebar,
    toggleSidebar
  }
}
