import React, { useState } from 'react'
import { useOrganizations } from '@/hooks/useOrganizations'
import { OrganizationHeader } from './OrganizationHeader'
import { OrganizationStats } from './OrganizationStats'
import { OrganizationList } from './OrganizationList'
import { InviteOrganizationModal } from './InviteOrganizationModal'

export default function Organization() {
    const [isInviteModalOpen, setIsInviteModalOpen] = useState(false)
    
    const {
        organizations,
        loading,
        error,
        searchTerm,
        setSearchTerm,
        totalOrganizations,
        activeOrganizations,
        inactiveOrganizations,
        loadOrganizations,
        updateOrganization
    } = useOrganizations()

    const handleNewOrganization = () => {
        setIsInviteModalOpen(true)
    }

    const handleCloseInviteModal = () => {
        setIsInviteModalOpen(false)
    }

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="p-6 bg-gray-50 min-h-screen">
                <div className="bg-red-50 border border-red-200 rounded-lg p-6 text-center">
                    <div className="text-red-600 mb-2">
                        <svg className="h-12 w-12 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                        </svg>
                    </div>
                    <h3 className="text-lg font-medium text-red-800 mb-2">Error al cargar las organizaciones</h3>
                    <p className="text-red-600 mb-4">{error}</p>
                    <button 
                        onClick={loadOrganizations}
                        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
                    >
                        Reintentar
                    </button>
                </div>
            </div>
        )
    }

    return (
        <div className="p-6 bg-gray-50 min-h-screen">
            {/* Header */}
            <div className="mb-8">
                <OrganizationHeader
                    searchTerm={searchTerm}
                    onSearchChange={setSearchTerm}
                    onNewOrganization={handleNewOrganization}
                    onRefresh={loadOrganizations}
                    isRefreshing={loading}
                />

                <OrganizationStats
                    organizations={organizations}
                />
            </div>

            {/* Organizations List */}
            <div className="bg-white rounded-lg shadow-sm border">
                <div className="p-6 border-b">
                    <h2 className="text-xl font-semibold text-gray-900">Lista de Organizaciones</h2>
                    <p className="text-gray-600 mt-1">Gestiona las organizaciones del sistema</p>
                </div>
                <div className="p-6">
                    <OrganizationList
                        organizations={organizations}
                        searchTerm={searchTerm}
                        onOrganizationUpdate={updateOrganization}
                    />
                </div>
            </div>

            {/* Modal de invitación */}
            <InviteOrganizationModal
                isOpen={isInviteModalOpen}
                onClose={handleCloseInviteModal}
                onOrganizationCreated={loadOrganizations}
            />
        </div>
    )
}