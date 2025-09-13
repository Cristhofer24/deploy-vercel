import React from 'react'

interface OrganizationFormSectionProps {
  formData: {
    nameOrganization: string
    addressOrganization: string
    phoneOrganization: string
    emailOrganization: string
    adminEmail: string
    adminPassword: string
  }
  onInputChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void
}

export const OrganizationFormSection: React.FC<OrganizationFormSectionProps> = ({
  formData,
  onInputChange
}) => {
  return (
    <div className="space-y-6">
      {/* Información de la organización */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nombre de la Organización
          </label>
          <input
            type="text"
            name="nameOrganization"
            value={formData.nameOrganization}
            onChange={onInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Teléfono
          </label>
          <input
            type="text"
            name="phoneOrganization"
            value={formData.phoneOrganization}
            onChange={onInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email de la Organización
          </label>
          <input
            type="email"
            name="emailOrganization"
            value={formData.emailOrganization}
            onChange={onInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Email del Administrador
          </label>
          <input
            type="email"
            name="adminEmail"
            value={formData.adminEmail}
            onChange={onInputChange}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Nueva Contraseña del Administrador
          </label>
          <input
            type="password"
            name="adminPassword"
            value={formData.adminPassword}
            onChange={onInputChange}
            placeholder="Dejar vacío para mantener la actual"
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
      </div>

      {/* Dirección */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Dirección
        </label>
        <textarea
          name="addressOrganization"
          value={formData.addressOrganization}
          onChange={onInputChange}
          rows={3}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        />
      </div>
    </div>
  )
}
