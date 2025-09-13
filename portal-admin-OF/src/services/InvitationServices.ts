import axios from 'axios';
import { config } from '@/config';
import type { Invitation } from '@/type/interfaceInvitation';
import { getOrganizationId, getToken } from '@/utils/auth';

// Cliente Axios para invitaciones
const invitationsApiClient = axios.create({
  baseURL: config.api.API_INVITE,
  headers: {
    'Content-Type': 'application/json',
    'api-key': config.ApiKeys.APIKEY,
  },
});

// Interceptor para agregar token de autenticación
invitationsApiClient.interceptors.request.use(
  (config) => {
    const token = getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Interceptor para manejar errores
invitationsApiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      const errorMessage = error.response.data?.message ||
                          error.response.data?.error ||
                          error.response.statusText;
      throw new Error(`Error del servidor: ${errorMessage}`);
    } else if (error.request) {
      throw new Error('Error de conexión: No se pudo conectar al servidor');
    } else {
      throw new Error(`Error de configuración: ${error.message}`);
    }
  }
);

export async function sendBulkInvitations(invitations: Invitation[]): Promise<Invitation[]> {
  const organizationId = getOrganizationId();
  const token = getToken();

  if (!organizationId) {
    throw new Error('No se encontró idOrganizacion en localStorage');
  }

  if (!token) {
    throw new Error('No se encontró token de autenticación');
  }

  const invitationsWithOrganization = invitations.map(invite => ({
    ...invite,
    organizationId
    // El token se genera en el backend al crear la invitación
  }));

  const response = await invitationsApiClient.post('/invitation/savefile', invitationsWithOrganization);
  return response.data;
}

export async function fetchAllInvitations(): Promise<Invitation[]> {
  const organizationId = getOrganizationId();
  const token = getToken();

  if (!organizationId) {
    throw new Error('No se encontró idOrganizacion del servicio en localStorage');
  }

  if (!token) {
    throw new Error('No se encontró token de autenticación');
  }

  const response = await invitationsApiClient.get('/invitation/all');
  const allInvitations: Invitation[] = response.data;
  return allInvitations.filter(invite => invite.organizationId === organizationId);
}
export async function markInvitationsAsSent(ids: string[]): Promise<void> {
  await invitationsApiClient.post('/invitation/status', ids);
}
