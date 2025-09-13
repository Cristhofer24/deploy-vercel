import React, { useEffect, useState } from 'react';
import { isAuthenticated, redirectToLogin } from '@/utils/auth';

interface SecurityProps {
  children: React.ReactNode;
  redirectTo?: string;
}

export default function Security({ children, redirectTo = '/Login' }: SecurityProps) {
  const [isCheckingAuth, setIsCheckingAuth] = useState(true);
  const [isAuth, setIsAuth] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const authenticated = isAuthenticated();
      setIsAuth(authenticated);
      setIsCheckingAuth(false);

      // Si no está autenticado, redirigir al login
      if (!authenticated) {
        redirectToLogin();
      }
    };

    // Verificar autenticación inmediatamente
    checkAuth();

    // También verificar cuando cambie el localStorage (por si se elimina el token)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'auth_token' && !e.newValue) {
        // Token fue removido, redirigir al login
        setIsAuth(false);
        redirectToLogin();
      }
    };

    window.addEventListener('storage', handleStorageChange);

    return () => {
      window.removeEventListener('storage', handleStorageChange);
    };
  }, []);

  // Mostrar loading mientras se verifica la autenticación
  if (isCheckingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Verificando autenticación...</p>
        </div>
      </div>
    );
  }

  // Si no está autenticado, no renderizar nada (ya se redirigió)
  if (!isAuth) {
    return null;
  }

  // Si está autenticado, renderizar los hijos
  return <>{children}</>;
}
