import React from 'react'
import CloseSideBarIcon from '../icons/CloseSideBarIcon'
import OpenSideBar from '../icons/OpenSideBar'
import { useSidebar } from '../hook/useSidebar'
import { useHeaderClasses } from '../hook/useHeaderClasses'

export default function Header() {
  const { sidebarOpen, toggleSidebar, openSidebar, isDesktop } = useSidebar()
  const headerClasses = useHeaderClasses()

  // Función para manejar el clic del botón según el dispositivo
  const handleButtonClick = () => {
    if (isDesktop) {
      // En desktop: usar toggle (abrir/cerrar)
      toggleSidebar()
    } else {
      // En mobile: solo abrir directamente
      openSidebar()
    }
  }

  return (
    <div className="flex items-center px-4 py-3 header-fade-in">
      <div className="w-1 h-8 bg-purple-600 rounded-full mr-4"></div>
      <div className="flex items-center gap-3">
        <button
          onClick={handleButtonClick}
          className="w-6 h-6 bg-gray-300 rounded flex items-center justify-center hover:bg-gray-400 transition-colors duration-200"
        >
          {isDesktop ? (
            // En desktop: mostrar botón de cerrar/abrir según el estado
            sidebarOpen ? (
              <CloseSideBarIcon className="w-4 h-4 text-gray-600" />
            ) : (
              <OpenSideBar className="w-4 h-4 text-gray-600" />
            )
          ) : (
            // En mobile: siempre mostrar botón de abrir
            <OpenSideBar className="w-4 h-4 text-gray-600" />
          )}
        </button>
        <span className="text-gray-700 font-medium">Portal Administrativo</span>
      </div>
    </div>
  )
}
