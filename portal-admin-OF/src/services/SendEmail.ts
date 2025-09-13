import axios from 'axios';
import type { AxiosInstance } from 'axios';
import { config } from '../config';
import type { ISendEmailService, IApiResponse } from '../type/interfaces';
import type { sendMail } from '../type/sendMail';
import { handleApiError } from './ErrorService';

export class SendMailService implements ISendEmailService {
  private readonly apiClient: AxiosInstance;

  constructor() {
    this.apiClient = axios.create({
      baseURL: config.api.API_MAIL,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'api-key': config.ApiKeys.APIKEY,
      },
    });

    // Interceptor para agregar token de autenticación
    this.apiClient.interceptors.request.use(
      (axiosConfig) => {
        const token = localStorage.getItem(config.auth.tokenKey);
        if (token) {
          axiosConfig.headers.Authorization = `Bearer ${token}`;
        }
        return axiosConfig;
      },
      (error) => {
        return Promise.reject(error);
      }
    );

    // Interceptor para manejo de errores
    this.apiClient.interceptors.response.use(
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
  }

  async sendEmail({ to, subject, body }: sendMail): Promise<IApiResponse<any>> {
    try {
      const token = localStorage.getItem(config.auth.tokenKey);
      if (!token) {
        return { error: handleApiError('Usuario no autenticado') };
      }

      const response = await this.apiClient.post('/mail/send', {
        to,
        subject,
        body
      });

      return { data: response.data };
    } catch (error) {
      console.error('Error in sendEmail:', error);
      return { error: handleApiError(error) };
    }
  }
}
