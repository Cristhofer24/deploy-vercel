import React, { useState } from 'react'
import { Modal } from '@/react/ui/Modal'
import { SendMailService } from '@/services/SendEmail'
import { config } from '@/config'
import InviteUrlOrganization from '@/react/widgets/invitations/inviteUrlOrganization'
import { renderToStaticMarkup } from 'react-dom/server'

export interface InviteOrganizationModalProps {
  isOpen: boolean
  onClose: () => void
  onOrganizationCreated?: () => void
}

export const InviteOrganizationModal: React.FC<InviteOrganizationModalProps> = ({
  isOpen,
  onClose,
  onOrganizationCreated
}) => {
  const [email, setEmail] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [success, setSuccess] = useState(false)
  const [inviteUrl, setInviteUrl] = useState('')

  const sendMailService = new SendMailService()



  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError(null)
    setSuccess(false)

    try {
      // Generar URL de invitación
      const baseUrl = config.url.Register_url_organization
      setInviteUrl(inviteUrl)
   
      const html = renderToStaticMarkup(
        <InviteUrlOrganization 
          url={baseUrl}
        />
      );

      // Enviar el correo
      const response = await sendMailService.sendEmail({
        to: [email],
        subject: 'Invitación para Registrar tu Organización en OptiFace',
        body: html
      })

      if (response.data) {
        setSuccess(true)
        // Cerrar modal después de un delay para mostrar el mensaje de éxito
        setTimeout(() => {
          onClose()
          setEmail('')
          setSuccess(false)
          setInviteUrl('')
        }, 2000)
      } else if (response.error) {
        setError(response.error.message || 'Error al enviar la invitación')
      }
    } catch (error) {
      console.error('Error al enviar invitación:', error)
      setError('Error al enviar la invitación. Intenta nuevamente.')
    } finally {
      setLoading(false)
    }
  }

  const handleClose = () => {
    if (!loading) {
      onClose()
      setEmail('')
      setError(null)
      setSuccess(false)
      setInviteUrl('')
    }
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Invitar Nueva Organización"
      className="sm:max-w-2xl"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Success Message */}
        {success && (
          <div className="bg-green-50 border border-green-200 rounded-md p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-green-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-green-800">
                  ¡Invitación enviada exitosamente!
                </p>
                <p className="text-sm text-green-700 mt-1">
                  Se ha enviado un correo de invitación a {email}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-md p-4">
            <div className="flex">
              <div className="flex-shrink-0">
                <svg className="h-5 w-5 text-red-400" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                </svg>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-red-800">
                  {error}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Información del modal */}
        <div className="bg-blue-50 border border-blue-200 rounded-md p-4">
          <div className="flex">
            <div className="flex-shrink-0">
              <svg className="h-5 w-5 text-blue-400" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
              </svg>
            </div>
            <div className="ml-3">
              <h3 className="text-sm font-medium text-blue-800">
                Invitación de Organización
              </h3>
              <p className="text-sm text-blue-700 mt-1">
                Envía una invitación por correo electrónico para que una nueva organización se registre en OptiFace.
              </p>
            </div>
          </div>
        </div>

        {/* Campo de email */}
        <div>
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-1">
            Correo Electrónico del Administrador *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            placeholder="admin@organizacion.com"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <p className="text-xs text-gray-500 mt-1">
            Se enviará un correo de invitación a esta dirección
          </p>
        </div>

        {/* Preview del email (solo si hay URL generada) */}
        {inviteUrl && (
          <div className="border border-gray-200 rounded-md p-4 bg-gray-50">
            <h4 className="text-sm font-medium text-gray-700 mb-2">Vista previa del correo:</h4>
            <div className="text-xs text-gray-600 space-y-1">
              <p><strong>Para:</strong> {email}</p>
              <p><strong>Asunto:</strong> Invitación para Registrar tu Organización en OptiFace</p>
              <p><strong>URL de registro:</strong></p>
              <p className="break-all text-blue-600 bg-white p-2 rounded border">{inviteUrl}</p>
            </div>
          </div>
        )}

        {/* Botones */}
        <div className="flex justify-end space-x-3 pt-4">
          <button
            type="button"
            onClick={handleClose}
            disabled={loading}
            className="px-4 py-2 text-sm font-medium text-gray-700 bg-white border border-gray-300 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          >
            Cancelar
          </button>
          <button
            type="submit"
            disabled={loading || !email}
            className="px-4 py-2 text-sm font-medium text-white bg-blue-600 border border-transparent rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50"
          >
            {loading ? 'Enviando...' : 'Enviar Invitación'}
          </button>
        </div>
      </form>
    </Modal>
  )
}
