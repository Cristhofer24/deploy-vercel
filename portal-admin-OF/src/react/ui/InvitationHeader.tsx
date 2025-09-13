import React, { useState } from 'react'

interface InvitationHeaderProps {
  onDownloadTemplate: () => void
  onNewInvitation: () => void
  onSendAllPending: () => void
  pendingCount: number
  isSending: boolean
}

export default function InvitationHeader({ 
  onDownloadTemplate, 
  onNewInvitation,
  onSendAllPending,
  pendingCount,
  isSending
}: InvitationHeaderProps) {

  return (
    <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 mb-6">
      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={onDownloadTemplate}
          className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-lg hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          Descargar Plantilla
        </button>

        <button
          onClick={onSendAllPending}
          disabled={isSending || pendingCount === 0}
          className={`px-4 py-2 text-sm font-medium text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors shadow-sm disabled:opacity-50 disabled:cursor-not-allowed ${
            pendingCount === 0 ? 'bg-gray-300 hover:bg-gray-300 focus:ring-gray-300' : 'bg-green-600 hover:bg-green-700 focus:ring-green-500'
          }`}
        >
          {isSending ? 'Enviando...' : `Enviar invitaciones pendientes${pendingCount > 0 ? ` (${pendingCount})` : ''}`}
        </button>
        
        <button
          onClick={onNewInvitation}
          className="px-6 py-2 text-sm font-medium text-white bg-blue-600 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors shadow-sm"
        >
          Nueva Invitación
        </button>
      </div>
    </div>
  )
}
