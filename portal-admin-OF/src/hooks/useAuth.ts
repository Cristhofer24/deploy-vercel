import { useState, useEffect } from 'react';
import { authService } from '@/services/AuthServices';
import { isAuthenticated, removeToken, redirectToLogin } from '@/utils/auth';

export function useAuth() {
  const [isAuth, setIsAuth] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const authenticated = isAuthenticated();
        setIsAuth(authenticated);

        if (authenticated) {
          // Obtener información del usuario actual
          const { data } = await authService.getCurrentUser();
          if (data) {
            setUser(data);
          }
        }
      } catch (error) {
        console.error('Error checking auth:', error);
        setIsAuth(false);
      } finally {
        setIsLoading(false);
      }
    };

    checkAuth();
  }, []);

  const login = async (credentials: { email: string; password: string }) => {
    try {
      const result = await authService.loginUser(credentials);
      if (result.data) {
        setIsAuth(true);
        setUser(result.data);
        return { success: true, data: result.data };
      }
      return { success: false, error: result.error };
    } catch (error) {
      return { success: false, error };
    }
  };

  const logout = async () => {
    try {
      await authService.logoutUser();
      removeToken();
      setIsAuth(false);
      setUser(null);
      redirectToLogin();
    } catch (error) {
      console.error('Error during logout:', error);
      // Forzar logout del lado cliente aunque falle el servidor
      removeToken();
      setIsAuth(false);
      setUser(null);
      redirectToLogin();
    }
  };

  return {
    isAuthenticated: isAuth,
    isLoading,
    user,
    login,
    logout
  };
}
