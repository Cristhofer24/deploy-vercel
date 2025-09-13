import React, { useRef, useState } from 'react'
import UploadIcon from '../icons/UploadIcon'

interface InvitationBulkUploadProps {
  onFileSelect: (file: File, role: string) => void
  isUploading?: boolean
  selectedRole: string
  onRoleChange: (role: string) => void
}

export default function InvitationBulkUpload({
  onFileSelect,
  isUploading = false,
  selectedRole,
  onRoleChange
}: InvitationBulkUploadProps) {
  const fileInputRef = useRef<HTMLInputElement>(null)
  const [isDragOver, setIsDragOver] = useState(false)

  const roles = [
    { value: 'STUDENT', label: 'Estudiante' },
    { value: 'TEACHER', label: 'Profesor' }
  ]

  const handleFileSelect = (file: File) => {
    console.log('InvitationBulkUpload - handleFileSelect called with role:', selectedRole)
    console.log('InvitationBulkUpload - file:', file.name, 'type:', file.type)

    if (!selectedRole) {
      console.log('InvitationBulkUpload - No role selected, showing alert')
      alert('Por favor selecciona un rol antes de cargar el archivo')
      return
    }

    const validTypes = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet', // .xlsx
      'text/csv', // .csv
      'application/csv' // .csv
    ]

    if (file && validTypes.includes(file.type)) {
      onFileSelect(file, selectedRole)
    } else {
      alert('Por favor selecciona un archivo Excel (.xlsx) o CSV (.csv) válido')
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
    
    const files = Array.from(e.dataTransfer.files)
    if (files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleClick = () => {
    fileInputRef.current?.click()
  }

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      handleFileSelect(files[0])
    }
  }

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-8">
      <div className="mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Carga Masiva de Invitaciones</h3>
        <p className="text-sm text-gray-500 mt-1">
          Sube un archivo Excel con las invitaciones para envío masivo
        </p>
      </div>

      {/* Role Selection */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Selecciona el rol para las invitaciones
        </label>
        <div className="flex space-x-4">
          {roles.map((role) => (
            <label key={role.value} className="flex items-center">
              <input
                type="radio"
                name="role"
                value={role.value}
                checked={selectedRole === role.value}
                onChange={(e) => onRoleChange(e.target.value)}
                className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300"
              />
              <span className="ml-2 text-sm text-gray-700">{role.label}</span>
            </label>
          ))}
        </div>
        {!selectedRole && (
          <p className="mt-1 text-sm text-red-600">Debes seleccionar un rol para continuar</p>
        )}
      </div>

      <div
        className={`border-2 border-dashed rounded-lg p-8 text-center transition-colors ${
          isDragOver 
            ? 'border-blue-400 bg-blue-50' 
            : 'border-gray-300 hover:border-gray-400'
        } ${isUploading || !selectedRole ? 'opacity-50 pointer-events-none' : 'cursor-pointer'}`}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onClick={selectedRole ? handleClick : undefined}
      >
        <div className="flex flex-col items-center">
          <UploadIcon className="w-12 h-12 text-gray-400 mb-4" />
          <p className="text-lg font-medium text-gray-700 mb-2">
            Arrastra tu archivo Excel o CSV aquí
          </p>
          <p className="text-sm text-gray-500 mb-4">
            O haz clic para seleccionar un archivo
          </p>
          <button
            type="button"
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
            onClick={(e) => {
              e.stopPropagation()
              handleClick()
            }}
          >
            Seleccionar Archivo
          </button>
        </div>
      </div>

        <input
          ref={fileInputRef}
          type="file"
          accept=".xlsx,.csv"
          onChange={handleFileInputChange}
          className="hidden"
        />

      {isUploading && (
        <div className="mt-4 flex items-center justify-center">
          <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
          <span className="ml-2 text-sm text-gray-600">Procesando archivo...</span>
        </div>
      )}
    </div>
  )
}
