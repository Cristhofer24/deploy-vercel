import { authService } from '@/services/AuthServices';
import type { User } from '@/type/user-interface';

interface LoginProps {
  setErrorMessage: (msg: string | null) => void;
  setRedirecting: (value: boolean) => void;
}

export function useLogin({ setErrorMessage, setRedirecting }: LoginProps) {
  const loginUser = async (user: User) => {
    try {
      const { data, error } = await authService.loginUser(user);

      if (error) {
        if (
          error.message?.toLowerCase().includes('password') ||
          error.message?.toLowerCase().includes('contraseña') ||
          error.message?.toLowerCase().includes('invalid credentials') ||
          error.message?.toLowerCase().includes('unauthorized') ||
          error.status === 401
        ) {
          setErrorMessage('Error: Contraseña inválida');
        } else {
          setErrorMessage('Error: Usuario no encontrado o inhabilitado');
        }
        return null;
      }

      if (!data || !data.role || !data.token) {
        setErrorMessage('Error: Rol inválido, token no encontrado o expirado');
        return null;
      }

      const normalizedRole = (() => {
        const rawRole = data.role.toUpperCase();
        if (rawRole.includes('SUPER')) return 'SUPERADMIN';
        if (rawRole.includes('ADMIN')) return 'ADMIN';
        if (rawRole.includes('TEACHER')) return 'TEACHER';
        if (rawRole.includes('STUDENT')) return 'STUDENT';
        return 'USUARIO';
      })();

      const allowedRoles = ['SUPERADMIN', 'ADMIN'];
      if (!allowedRoles.includes(normalizedRole)) {
        setErrorMessage('No tiene permisos para acceder a esta aplicación');
        return null;
      }

      // Log de lo que se va a guardar en localStorage
      console.log('=== SAVING TO LOCALSTORAGE ===');
      console.log('Normalized Role:', normalizedRole);
      console.log('Token:', data.token);
      console.log('Full Name:', data.fullName);
      console.log('Organization ID from backend:', data.organizationId);
      console.log('Organization ID as string:', data.organizationId?.toString());
      
      // Guardar datos en localStorage
      localStorage.setItem('role', normalizedRole);
      localStorage.setItem('auth_token', data.token);
      
      if (data.fullName) {
        localStorage.setItem('fullName', data.fullName);
      }
      
      // Guardar organizationId del backend
      if (data.organizationId) {
        localStorage.setItem('organizationId', data.organizationId.toString());
        console.log('Organization ID saved from backend response');
      } else {
        console.warn('No organizationId received from backend');
      }
      
      // Verificar que se guardó correctamente
      console.log('=== VERIFICATION AFTER SAVING ===');
      console.log('Saved role:', localStorage.getItem('role'));
      console.log('Saved token:', localStorage.getItem('auth_token'));
      console.log('Saved fullName:', localStorage.getItem('fullName'));
      console.log('Saved organizationId:', localStorage.getItem('organizationId'));
      console.log('=== END SAVING DEBUG ===');

      setRedirecting(true);
      setTimeout(() => {
        window.location.href = '/Dashboard';
      }, 2000);

      return data;
    } catch (err) {
      console.error('Unexpected error in login:', err);
      setErrorMessage('Error: Usuario no encontrado o inhabilitado');
      return null;
    }
  };

  return { loginUser };
}
