import axios, { type AxiosResponse } from 'axios';
import type { OrganizationAdminResponseDTO, OrganizationAdminRequestDTO } from '@/interfaces/OrganizationAdminsInterface';
import { config } from '@/config';
import { AppError, handleApiError } from './ErrorService';

export interface IApiResponse<T> {
  data?: T;
  error?: AppError;
}

export class OrganizationAdminService {
  private readonly baseUrl: string;
  private axiosInstance;

  constructor() {
    this.baseUrl = config.api.API_USERS; // URL base del servicio de organizaciones
    
    // Configurar instancia de axios
    this.axiosInstance = axios.create({
      baseURL: this.baseUrl,
      headers: {
        'api-key': config.ApiKeys.APIKEY,
        'Content-Type': 'application/json',
      },
    });

    // Interceptor para respuestas
    this.axiosInstance.interceptors.response.use(
      (response: AxiosResponse) => response,
      (error) => {
        return Promise.reject(error);
      }
    );
  }

  /**
   * Obtiene una organización por su ID
   * @param organizationId - ID de la organización a obtener
   * @returns Promise con la respuesta de la organización
   */
  async getOrganizationWithId(organizationId: string): Promise<IApiResponse<OrganizationAdminResponseDTO | OrganizationAdminResponseDTO[]>> {
    try {
      const response = await this.axiosInstance.get(`/admins/getOrganizationWithId/${organizationId}`);
      return { data: response.data };
    } catch (error: any) {
      if (error.response) {
        // El servidor respondió con un código de error
        const errorData = error.response.data;
        
        const appError = new AppError(
          errorData?.message ?? `HTTP ${error.response.status}: ${error.response.statusText}`,
          'ORGANIZATION_ERROR',
          error.response.status
        );
        return { error: appError };
      } else if (error.request) {
        // La petición se hizo pero no se recibió respuesta
        return { error: new AppError('No se pudo conectar con el servidor', 'NETWORK_ERROR', 0) };
      } else {
        // Algo más pasó
        return { error: handleApiError(error) };
      }
    }
  }

  /**
   * Obtiene todas las organizaciones
   * @returns Promise con la lista de organizaciones
   */
  async getAllOrganizations(): Promise<IApiResponse<OrganizationAdminResponseDTO[]>> {
    try {
      const response = await this.axiosInstance.get('/admins/getAllOrganizationsWithAdmins');
      return { data: response.data };
    } catch (error: any) {
      if (error.response) {
        const errorData = error.response.data;
        const appError = new AppError(
          errorData?.message ?? `HTTP ${error.response.status}: ${error.response.statusText}`,
          'ORGANIZATION_ERROR',
          error.response.status
        );
        return { error: appError };
      } else if (error.request) {
        return { error: new AppError('No se pudo conectar con el servidor', 'NETWORK_ERROR', 0) };
      } else {
        return { error: handleApiError(error) };
      }
    }
  }

  /**
   * Actualiza una organización por su ID
   * @param orgAdminId - ID de la organización a actualizar
   * @param requestDTO - Datos de la organización a actualizar
   * @returns Promise con la respuesta de la organización actualizada
   */
  async updateOrganization(orgAdminId: string, requestDTO: OrganizationAdminRequestDTO): Promise<IApiResponse<OrganizationAdminResponseDTO>> {
    try {
      const response = await this.axiosInstance.put(`/admins/update/${orgAdminId}`, requestDTO);
      return { data: response.data };
    } catch (error: any) {
      if (error.response) {
        const errorData = error.response.data;
        const appError = new AppError(
          errorData?.message ?? `HTTP ${error.response.status}: ${error.response.statusText}`,
          'ORGANIZATION_UPDATE_ERROR',
          error.response.status
        );
        return { error: appError };
      } else if (error.request) {
        return { error: new AppError('No se pudo conectar con el servidor', 'NETWORK_ERROR', 0) };
      } else {
        return { error: handleApiError(error) };
      }
    }
  }

  /**
   * Activa una organización
   * @param adminId - ID del admin de la organización a activar
   * @returns Promise con la respuesta de la organización actualizada
   */
  async activateOrganization(adminId: string): Promise<IApiResponse<OrganizationAdminResponseDTO>> {
    try {
      const response = await this.axiosInstance.patch(`/admins/activate/${adminId}`);
      return { data: response.data };
    } catch (error: any) {
      if (error.response) {
        const errorData = error.response.data;
        const appError = new AppError(
          errorData?.message ?? `HTTP ${error.response.status}: ${error.response.statusText}`,
          'ORGANIZATION_ACTIVATE_ERROR',
          error.response.status
        );
        return { error: appError };
      } else if (error.request) {
        return { error: new AppError('No se pudo conectar con el servidor', 'NETWORK_ERROR', 0) };
      } else {
        return { error: handleApiError(error) };
      }
    }
  }

  /**
   * Desactiva una organización
   * @param adminId - ID del admin de la organización a desactivar
   * @returns Promise con la respuesta de la organización actualizada
   */
  async deactivateOrganization(adminId: string): Promise<IApiResponse<OrganizationAdminResponseDTO>> {
    try {
      const response = await this.axiosInstance.put(`/admins/deactivate/${adminId}`);
      return { data: response.data };
    } catch (error: any) {
      if (error.response) {
        const errorData = error.response.data;
        const appError = new AppError(
          errorData?.message ?? `HTTP ${error.response.status}: ${error.response.statusText}`,
          'ORGANIZATION_DEACTIVATE_ERROR',
          error.response.status
        );
        return { error: appError };
      } else if (error.request) {
        return { error: new AppError('No se pudo conectar con el servidor', 'NETWORK_ERROR', 0) };
      } else {
        return { error: handleApiError(error) };
      }
    }
  }
}
  

export const organizationAdminService = new OrganizationAdminService();
