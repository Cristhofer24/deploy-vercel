import React, { useState } from 'react'
import type { TCourse } from '@/type/CourseInterface'

interface CourseTableProps {
  courses: TCourse[]
  loading?: boolean
}

export default function CourseTable({ courses, loading = false }: CourseTableProps) {
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 4

  // Calcular paginación
  const totalPages = Math.ceil(courses.length / itemsPerPage)
  const startIndex = (currentPage - 1) * itemsPerPage
  const endIndex = startIndex + itemsPerPage
  const currentCourses = courses.slice(startIndex, endIndex)

  const goToPage = (page: number) => {
    setCurrentPage(Math.max(1, Math.min(page, totalPages)))
  }

  if (loading) {
    return (
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
        <div className="flex items-center justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-gray-500">Cargando cursos...</span>
        </div>
      </div>
    )
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Cursos Registrados</h3>
        <p className="text-sm text-gray-500 mt-1">Listado general de cursos</p>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full">
          <thead>
            <tr className="border-b border-gray-200">
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Curso</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Docente</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Código</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Año Escolar</th>
              <th className="text-left py-3 px-4 font-semibold text-gray-700">Estado</th>
            </tr>
          </thead>
          <tbody>
            {currentCourses.length === 0 && courses.length === 0 ? (
              <tr>
                <td colSpan={5} className="text-center py-8 text-gray-500">No hay cursos disponibles</td>
              </tr>
            ) : (
              currentCourses.map((course) => (
                <tr key={course.courseId || course.codeCourse} className="border-b border-gray-100 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <div className="font-medium text-gray-900">{course.nameCourse}</div>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">
                    {(course as any).teacherName || (course.teacherId ? course.teacherId : 'Sin maestro')}
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-700">{course.codeCourse}</td>
                  <td className="py-3 px-4 text-sm text-gray-700">{course.schoolYear || '—'}</td>
                  <td className="py-3 px-4">
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${course.active === true ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                      {course.active === true ? 'Activo' : 'Inactivo'}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Paginación */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between px-4 py-3 bg-white border-t border-gray-200 sm:px-6">
          <div className="flex items-center">
            <p className="text-sm text-gray-700">
              Mostrando <span className="font-medium">{startIndex + 1}</span> a{' '}
              <span className="font-medium">{Math.min(endIndex, courses.length)}</span> de{' '}
              <span className="font-medium">{courses.length}</span> resultados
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
  )
}