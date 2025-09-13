import React from 'react'
import { UpdateIcon } from '@/icons/react/UpdateIcon'

interface ModalHeaderProps {
  title: string
  isEditing: boolean
  onEdit: () => void
  onClose: () => void
  showEditButton?: boolean
}

export const ModalHeader: React.FC<ModalHeaderProps> = ({
  title,
  isEditing,
  onEdit,
  onClose,
  showEditButton = true
}) => {
  return (
    <div className="flex items-center justify-between p-6 border-b">
      <h2 className="text-2xl font-bold text-gray-900">
        {title}
      </h2>
      <div className="flex items-center space-x-2">
        {!isEditing && showEditButton && (
          <button
            onClick={onEdit}
            className="px-4 py-2 border border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 hover:border-blue-400 transition-colors"
          >
            <UpdateIcon className="w-6 h-6 text-blue-600" />
          </button>
        )}
        <button
          onClick={onClose}
          className="p-2 text-gray-400 hover:text-gray-600 transition-colors"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
    </div>
  )
}
