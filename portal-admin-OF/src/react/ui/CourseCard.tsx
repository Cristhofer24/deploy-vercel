import React from 'react'
import type { TCourse } from '@/type/CourseInterface'

interface CourseCardProps {
  course: TCourse
}

export default function CourseCard({ course }: CourseCardProps) {
  const statusBadge = course.active === true ? (
    <span className="px-2 py-0.5 text-xs rounded-full bg-green-100 text-green-700">Activo</span>
  ) : (
    <span className="px-2 py-0.5 text-xs rounded-full bg-gray-100 text-gray-600">Inactivo</span>
  )

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 flex flex-col gap-4">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center">
            <span className="text-lg">📘</span>
          </div>
          <div>
            <div className="text-base font-semibold text-gray-900">{course.nameCourse}</div>
            <div className="text-sm text-gray-500">{course.codeCourse}</div>
          </div>
        </div>
        {statusBadge}
      </div>

      <div className="flex items-center gap-2 mt-2">
        <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-700">{course.schoolYear || 'Año: N/D'}</span>
        <span className="px-2 py-1 text-xs rounded-full bg-gray-100 text-gray-700">{course.codeCourse}</span>
      </div>

      <div className="flex items-center gap-3 mt-2">
        <button className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">
          ⚙️ Configurar
        </button>
        <button className="px-3 py-2 text-sm font-medium text-white bg-gray-800 rounded-lg hover:bg-gray-700">
          Ver Estudiantes
        </button>
      </div>
    </div>
  )
}


