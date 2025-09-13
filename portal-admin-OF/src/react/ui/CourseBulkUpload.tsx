import React from 'react'
import UploadIcon from '@/react/icons/UploadIcon'

interface CourseBulkUploadProps {
  title: string
  subtitle?: string
  loading?: boolean
  message?: string | null
  accept?: string
  onFileSelect: (file: File | undefined) => void
}

export default function CourseBulkUpload({ title, subtitle, loading = false, message, accept = '.xlsx,.csv', onFileSelect }: CourseBulkUploadProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
          {subtitle && <p className="text-sm text-gray-500 mt-1">{subtitle}</p>}
        </div>
        {message && (
          <div className={`px-3 py-1 rounded text-sm ${message.includes('exitos') ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>{message}</div>
        )}
      </div>

      <div className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors border-gray-300 hover:border-gray-400 ${loading ? 'opacity-50 pointer-events-none' : ''}`}>
        <div className="flex flex-col items-center">
          <UploadIcon className="w-12 h-12 text-gray-400 mb-4" />
          <div className="text-gray-600 mb-4">Arrastra tu archivo Excel o CSV aquí</div>
          <input type="file" accept={accept} className="hidden" id="course-file-input" onChange={(e) => onFileSelect(e.target.files?.[0])} />
          <label htmlFor="course-file-input" className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 cursor-pointer">
            {loading ? 'Procesando...' : 'Seleccionar Archivo'}
          </label>
        </div>
      </div>
    </div>
  )
}


