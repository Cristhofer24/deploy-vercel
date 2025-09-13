import type { User } from "@/type/user-interface";
import type { IAuthService, IApiResponse } from "@/type/interfaces";
import { config } from "@/config";
import { AppError, handleApiError } from "./ErrorService";

export class AuthService implements IAuthService {
  private readonly baseUrl: string;

  constructor() {
    this.baseUrl = config.api.baseUrl;
  }

  async loginUser(payload: User): Promise<IApiResponse<any>> {
    try {
      const response = await fetch(`${this.baseUrl}/auth/login`, {
        method: 'POST',
        headers: {
          'api-key': config.ApiKeys.APIKEY,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      });
      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ message: 'Unknown error' }));
        console.error('Login error response:', errorData);
        throw new AppError(
          errorData.message ?? `HTTP ${response.status}: ${response.statusText}`, 
          'AUTH_ERROR', 
          response.status
        );
      }

      const data = await response.json();
      if (data.token) {
        localStorage.setItem(config.auth.tokenKey, data.token);

      }
      return { data };
    } catch (error) {
      console.error('Login error caught:', error);
      return { error: handleApiError(error) };
    }
  }

  async logoutUser(): Promise<void> {
    try {
      localStorage.removeItem(config.auth.tokenKey);
      console.log('User logged out, token removed from localStorage');
    } catch (error) {
      console.error('Logout error:', error);
    }
  }

  async getCurrentUser(): Promise<IApiResponse<any>> {
    try {
      const token = localStorage.getItem(config.auth.tokenKey);
      if (!token) {
        throw new AppError('No authenticated user', 'AUTH_ERROR', 401);
      }

      const response = await fetch(`${this.baseUrl}/auth/me`, {
        headers: {
          'Authorization': `Bearer ${token}`,
          'api-key': config.ApiKeys.APIKEY,
        },
      });

      if (!response.ok) {
        throw new AppError('Failed to get current user', 'AUTH_ERROR', response.status);
      }

      const data = await response.json();
      return { data };
    } catch (error) {
      return { error: handleApiError(error) };
    }
  }
}

export const authService = new AuthService();
