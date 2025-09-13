import React, { useState } from 'react';
import useRecentActivities from '@/hooks/useRecentActivities';
import type { Activity } from '@/type/ActivityInterface';
import BookIcon from '@/icons/react/BookIcon';
import { MailIcon } from '@/icons/react/MailIcon';
import UserGroupIcon from '@/icons/react/UserGroupIcon';
import DashboardIcon from '@/icons/react/DashboardIcon';
import InfoIcon from '@/icons/react/InfoIcon';

export default function CurrentActivity() {
  const { activities, loading, error } = useRecentActivities();
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 4

  // Calcular paginación
  const totalPages = Math.ceil(activities.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentActivities = activities.slice(startIndex, endIndex)

  const goToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)))
  }

  const getActivityIcon = (type: Activity['type']) => {
    switch (type) {
      case 'course':
        return <BookIcon className="w-5 h-5 text-blue-600" />
      case 'invitation':
        return <MailIcon className="w-5 h-5 text-green-600" />
      case 'user':
        return <UserGroupIcon className="w-5 h-5 text-purple-600" />
      case 'system':
        return <DashboardIcon className="w-5 h-5 text-gray-600" />
      default:
        return <InfoIcon className="w-5 h-5 text-gray-600" />
    }
  }

  const getStatusColor = (status: Activity['status']) => {
    switch (status) {
      case 'success':
        return 'bg-green-100 text-green-700'
      case 'pending':
        return 'bg-yellow-100 text-yellow-700'
      case 'error':
        return 'bg-red-100 text-red-700'
      case 'completed':
        return 'bg-blue-100 text-blue-700'
      default:
        return 'bg-gray-100 text-gray-700'
    }
  }

  const getStatusText = (status: Activity['status']) => {
    switch (status) {
      case 'success':
        return 'Exitoso'
      case 'pending':
        return 'Pendiente'
      case 'error':
        return 'Error'
      case 'completed':
        return 'Completado'
      default:
        return 'Desconocido'
    }
  }

  const getTypeText = (type: Activity['type']) => {
    switch (type) {
      case 'course':
        return 'Curso'
      case 'invitation':
        return 'Invitación'
      case 'user':
        return 'Usuario'
      case 'system':
        return 'Sistema'
      default:
        return 'General'
    }
  }

  if (loading) return <div className="p-4">Cargando actividades...</div>;
  if (error) return <div className="p-4 text-red-500">Error: {error}</div>;

  return (
    <div className="w-full">
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <h2 className="text-2xl font-bold mb-1">Últimas Actividades</h2>
        <p className="text-gray-500 mb-4">Registro de las actividades más recientes en el sistema</p>
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead>
              <tr className="text-gray-500 text-sm border-b">
                <th className="px-4 py-2 text-left font-semibold">Actividad</th>
                <th className="px-4 py-2 text-left font-semibold">Tipo</th>
                <th className="px-4 py-2 text-left font-semibold">Estado</th>
              </tr>
            </thead>
            <tbody>
              {currentActivities.map((activity, idx) => (
                <tr key={activity.id || idx} className="border-b last:border-b-0 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <div className="flex items-center space-x-2">
                      {getActivityIcon(activity.type)}
                      <div>
                        <div className="font-medium text-gray-900">{activity.action}</div>
                        <div className="text-sm text-gray-500">{activity.description}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className="px-2 py-1 rounded-full text-xs font-semibold bg-gray-100 text-gray-700">
                      {getTypeText(activity.type)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getStatusColor(activity.status)}`}>
                      {getStatusText(activity.status)}
                    </span>
                  </td>
                </tr>
              ))}
              {currentActivities.length === 0 && (
                <tr>
                  <td colSpan={3} className="text-center text-gray-400 py-8">
                    No hay actividades recientes.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Paginación */}
        {totalPages > 1 && (
          <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200 sm:px-6 mt-4">
            <div className="flex items-center">
              <p className="text-sm text-gray-700">
                Mostrando <span className="font-medium">{startIndex + 1}</span> a{' '}
                <span className="font-medium">{Math.min(endIndex, activities.length)}</span> de{' '}
                <span className="font-medium">{activities.length}</span> resultados
              </p>
            </div>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => goToPage(currentPage - 1)}
                disabled={currentPage === 1}
                className="relative inline-flex items-center px-2 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              {/* Números de página */}
              {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                const pageNum = Math.max(1, Math.min(totalPages - 4, currentPage - 2)) + i
                if (pageNum > totalPages) return null

                return (
                  <button
                    key={pageNum}
                    onClick={() => goToPage(pageNum)}
                    className={`relative inline-flex items-center px-3 py-2 text-sm font-medium rounded-md ${
                      pageNum === currentPage
                        ? 'z-10 bg-blue-50 border-blue-500 text-blue-600'
                        : 'bg-white border-gray-300 text-gray-500 hover:bg-gray-50'
                    } border`}
                  >
                    {pageNum}
                  </button>
                )
              })}

              <button
                onClick={() => goToPage(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="relative inline-flex items-center px-2 py-2 text-sm font-medium text-gray-500 bg-white border border-gray-300 rounded-md hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}