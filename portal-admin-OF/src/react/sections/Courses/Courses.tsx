import { useLocalStorage } from '@/hooks/useLocalStorage'

import { useOrganization } from '@/react/hook/useOrganization'
import HeaderPanelAdmin from '@/react/ui/HeaderPanelAdmin'
import React from 'react'
import useCourses from '@/hooks/UseLoadCourse'
import useCourseImporter from '@/hooks/UseCourseImporter'
import CourseTable from '@/react/ui/CourseTable'
import SearchBar from '@/react/ui/SearchBar'
import NewCourseModal from '@/react/ui/NewCourseModal'
import CourseBulkUpload from '@/react/ui/CourseBulkUpload'
import BookIcon from '@/icons/react/BookIcon'

export default function Courses() {
    const { value: organizationId, loading: localStorageLoading } = useLocalStorage<string>('organizationId')
    const { organization, loading: organizationLoading, error: organizationError } = useOrganization(organizationId)
    const { courses, loading: coursesLoading, error: coursesError, reload } = useCourses()
    const { loading: importLoading, message: importMessage, importFile, setMessage } = useCourseImporter(reload)
    const [modalOpen, setModalOpen] = React.useState(false)
    const [saving, setSaving] = React.useState(false)
    
  return (
    <div>
        <HeaderPanelAdmin
        icon={<BookIcon className="w-6 h-6 text-vibrantBlue"/>}
        title="Cursos"
        subtitle="Panel de control de cursos"
        organization={organization}
        loading={organizationLoading || localStorageLoading}
        error={organizationError}
      />

      {/* Header actions */}
      <div className="flex items-center justify-end gap-3 mb-4">
        <button
          onClick={() => {
            const template = [['nombre','codigo','anoescolar'], ['Matemáticas','MATH-101','2025']]
            const csv = template.map(r => r.join(',')).join('\n')
            const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' })
            const a = document.createElement('a')
            a.href = URL.createObjectURL(blob)
            a.download = 'plantilla_cursos.csv'
            a.click()
          }}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50"
        >
          Plantilla Excel
        </button>
        <button
          onClick={() => setModalOpen(true)}
          className="px-4 py-2 text-sm font-medium text-white bg-green-600 rounded-lg hover:bg-green-700"
        >
          Registrar Curso
        </button>
      </div>

      {/* Stats cards */
      }
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="text-sm text-gray-600">Total cursos</div>
          <div className="text-2xl font-bold text-gray-900">{courses.length}</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="text-sm text-gray-600">Activos</div>
          <div className="text-2xl font-bold text-gray-900">{courses.filter(c => c.active === true).length}</div>
        </div>
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4">
          <div className="text-sm text-gray-600">Con profesor</div>
          <div className="text-2xl font-bold text-gray-900">{courses.filter(c => !!c.teacherId).length}</div>
        </div>
      </div>

      <CourseBulkUpload
        title="Registro Masivo de Cursos"
        subtitle="Sube un archivo Excel o CSV con los cursos"
        loading={importLoading}
        message={importMessage}
        onFileSelect={(file) => importFile(file)}
      />

      {/* Search + table */}
      <div className="mt-8">
        <SearchBar placeholder="Buscar por curso, docente o código..." onChange={(q) => {
          const query = q.trim().toLowerCase()
          if (!query) {
            return
          }
        }} />
        <CourseTable
          courses={courses}
          loading={coursesLoading}
        />
      </div>

      <NewCourseModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        loading={saving}
        onSubmit={async (course) => {
          setSaving(true)
          try {
            // Reutilizamos uploadCourses para 1 curso
            const { uploadCourses } = await import('@/services/CourseServices')
            // @ts-ignore
            await uploadCourses([course])
            await reload()
            setModalOpen(false)
          } finally {
            setSaving(false)
          }
        }}
      />
    </div>
  )
}
