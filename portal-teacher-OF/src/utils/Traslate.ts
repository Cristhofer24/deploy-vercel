export const translateRole = (role: string): string => {
    let translated = '';
      switch (role) {
        case 'ADMIN':
        translated = 'administrador';
        break;
        case 'TEACHER':
        translated = 'profesor';
        break;
        case 'STUDENT':
        translated = 'estudiante';
        break;
        default:
        translated = 'usuario';
      }
    return translated.charAt(0).toUpperCase() + translated.slice(1);
    };
    