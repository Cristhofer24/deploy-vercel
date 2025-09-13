import React, { useState } from 'react'
import type { TCourse } from '@/type/CourseInterface'

interface NewCourseModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (course: Omit<TCourse, 'courseId' | 'organizationId' | 'createdAt' | 'updatedAt'>) => Promise<void> | void
  loading?: boolean
}

export default function NewCourseModal({ isOpen, onClose, onSubmit, loading = false }: NewCourseModalProps) {
  const [form, setForm] = useState({
    nameCourse: '',
    codeCourse: '',
    schoolYear: '',
  })
  const [errors, setErrors] = useState<Record<string, string>>({})

  const validate = () => {
    const e: Record<string, string> = {}
    if (!form.nameCourse.trim()) e.nameCourse = 'El nombre es requerido'
    if (!form.codeCourse.trim()) e.codeCourse = 'El código es requerido'
    if (!form.schoolYear.trim()) e.schoolYear = 'El año escolar es requerido'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const handleChange = (k: string, v: string | boolean) => {
    setForm(prev => ({ ...prev, [k]: v }))
    if (errors[k]) setErrors(prev => ({ ...prev, [k]: '' }))
  }

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    await onSubmit({
      nameCourse: form.nameCourse.trim(),
      codeCourse: form.codeCourse.trim(),
      schoolYear: form.schoolYear.trim(),
      teacherId: null,
    })
  }

  const close = () => {
    setForm({ nameCourse: '', codeCourse: '', schoolYear: '' })
    setErrors({})
    onClose()
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-lg w-full mx-4">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">Registrar curso</h3>
          <button onClick={close} className="text-gray-400 hover:text-gray-600 transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
        <form onSubmit={submit} className="p-6 space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nombre del curso</label>
            <input value={form.nameCourse} onChange={(e) => handleChange('nameCourse', e.target.value)} className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.nameCourse ? 'border-red-300' : 'border-gray-300'}`} />
            {errors.nameCourse && <p className="text-sm text-red-600 mt-1">{errors.nameCourse}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Código</label>
            <input value={form.codeCourse} onChange={(e) => handleChange('codeCourse', e.target.value)} className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.codeCourse ? 'border-red-300' : 'border-gray-300'}`} />
            {errors.codeCourse && <p className="text-sm text-red-600 mt-1">{errors.codeCourse}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Año escolar</label>
            <input value={form.schoolYear} onChange={(e) => handleChange('schoolYear', e.target.value)} className={`w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent ${errors.schoolYear ? 'border-red-300' : 'border-gray-300'}`} placeholder="2025" />
            {errors.schoolYear && <p className="text-sm text-red-600 mt-1">{errors.schoolYear}</p>}
          </div>
          
          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={close} className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50">Cancelar</button>
            <button type="submit" disabled={loading} className="px-4 py-2 text-sm font-medium text-white bg-gray-900 rounded-lg hover:bg-gray-800 disabled:opacity-50">{loading ? 'Guardando...' : 'Registrar'}</button>
          </div>
        </form>
      </div>
    </div>
  )
}


