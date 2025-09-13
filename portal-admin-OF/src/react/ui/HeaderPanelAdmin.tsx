import React from 'react'
import type { OrganizationAdminResponseDTO } from '@/interfaces/OrganizationAdminsInterface'

interface HeaderPanelAdminProps {
  icon: React.ReactNode
  title: string
  subtitle: string
  organization?: OrganizationAdminResponseDTO | null
  loading?: boolean
  error?: string | null
}

export default function HeaderPanelAdmin({
  icon,
  title,
  subtitle,
  organization,
  loading = false,
  error = null
}: HeaderPanelAdminProps) {
  return (
    <div className="w-full">
      {/* Header del Dashboard */}
      <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-6 lg:mb-8 gap-4 lg:gap-0">
        {/* Sección izquierda - Icono, texto y organización (móvil) */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-3 lg:gap-4">
          {/* Icono y texto principal */}
          <div className="flex items-center gap-3 lg:gap-4">
            {/* Icono del Dashboard */}
            <div className="w-10 h-10 sm:w-12 sm:h-12 bg-gray-200 rounded-lg flex items-center justify-center flex-shrink-0">
              {icon}
            </div>
            
            <div className="min-w-0 flex-1">
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 truncate">{title}</h1>
              <p className="text-gray-500 text-xs sm:text-sm mt-1 truncate">{subtitle}</p>
            </div>
          </div>

          {/* Información de la organización - Móvil: debajo del título, Desktop: lado derecho */}
          <div className="lg:hidden">
            {loading ? (
              <div className="text-gray-400 text-sm">Cargando...</div>
            ) : error ? (
              <div className="text-red-500 text-sm break-words">Error al cargar</div>
            ) : organization ? (
              <div>
                <div className="text-gray-900 font-bold text-sm uppercase truncate">
                  {organization.nameOrganization}
                </div>
                <div className="text-gray-600 text-xs">Organización</div>
              </div>
            ) : (
              <div className="text-gray-400 text-sm">Sin organización</div>
            )}
          </div>
        </div>

        {/* Sección derecha - Información de la organización (solo desktop) */}
        <div className="hidden lg:flex lg:justify-end">
          <div className="text-right">
            {loading ? (
              <div className="text-gray-400 text-sm">Cargando...</div>
            ) : error ? (
              <div className="text-red-500 text-sm break-words">Error al cargar</div>
            ) : organization ? (
              <div>
                <div className="text-gray-900 font-bold text-xl uppercase truncate">
                  {organization.nameOrganization}
                </div>
                <div className="text-gray-600 text-sm">Organización</div>
              </div>
            ) : (
              <div className="text-gray-400 text-sm">Sin organización</div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
