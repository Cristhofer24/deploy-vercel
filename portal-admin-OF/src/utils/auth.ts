import { config } from '@/config';

/**
 * Verifica si el usuario está autenticado
 * @returns boolean - true si está autenticado, false si no
 */
export function isAuthenticated(): boolean {
  if (typeof window === 'undefined') {
    return false; // Server-side rendering
  }

  const token = localStorage.getItem(config.auth.tokenKey);
  return !!token;
}

/**
 * Obtiene el token de autenticación del localStorage
 * @returns string | null - El token si existe, null si no
 */
export function getToken(): string | null {
  if (typeof window === 'undefined') {
    return null; // Server-side rendering
  }

  return localStorage.getItem(config.auth.tokenKey);
}

/**
 * Remueve el token de autenticación (logout)
 */
export function removeToken(): void {
  if (typeof window === 'undefined') {
    return; // Server-side rendering
  }

  localStorage.removeItem(config.auth.tokenKey);
}

/**
 * Obtiene el ID de organización del localStorage
 * @returns string | null - El ID de organización si existe, null si no
 */
export function getOrganizationId(): string | null {
  if (typeof window === 'undefined') {
    return null; // Server-side rendering
  }

  return localStorage.getItem('organizationId');
}

/**
 * Redirige al usuario a la página de login
 */
export function redirectToLogin(): void {
  if (typeof window !== 'undefined') {
    window.location.href = '/Login';
  }
}

/**
 * Redirige al usuario al dashboard
 */
export function redirectToDashboard(): void {
  if (typeof window !== 'undefined') {
    window.location.href = '/Dashboard';
  }
}
