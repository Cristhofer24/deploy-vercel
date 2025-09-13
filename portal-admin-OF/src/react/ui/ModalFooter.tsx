import React from 'react'

interface ModalFooterProps {
  isVisible: boolean
  isLoading: boolean
  onCancel: () => void
  onSave: () => void
  cancelText?: string
  saveText?: string
  loadingText?: string
}

export const ModalFooter: React.FC<ModalFooterProps> = ({
  isVisible,
  isLoading,
  onCancel,
  onSave,
  cancelText = 'Cancelar',
  saveText = 'Guardar',
  loadingText = 'Guardando...'
}) => {
  if (!isVisible) return null

  return (
    <div className="flex items-center justify-end space-x-3 p-6 border-t bg-gray-50">
      <button
        onClick={onCancel}
        disabled={isLoading}
        className="px-4 py-2 text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-50"
      >
        {cancelText}
      </button>
      <button
        onClick={onSave}
        disabled={isLoading}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 flex items-center space-x-2"
      >
        {isLoading && (
          <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
        )}
        <span>{isLoading ? loadingText : saveText}</span>
      </button>
    </div>
  )
}
