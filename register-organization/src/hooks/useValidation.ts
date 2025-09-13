export const useValidation = () => {
  // Validación ASCII para números y letras
  const isValidASCII = (value: string): boolean => {
    return /^[a-zA-Z0-9\s@._-]+$/.test(value);
  };

  // Validación de email
  const isValidEmail = (email: string): boolean => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  };

  // Validación de teléfono (solo números, espacios, +, -, (, ) y entre 10-15 dígitos)
  const isValidPhone = (phone: string): boolean => {
    // Remover espacios, +, -, (, ) para contar solo dígitos
    const digitsOnly = phone.replace(/[\s+\-()]/g, '');
    return /^[\d\s+\-()]+$/.test(phone) && digitsOnly.length >= 10 && digitsOnly.length <= 15;
  };

  // Validación de contraseña (mínimo 8 caracteres, mayúsculas, minúsculas, números y caracteres especiales)
  const isValidPassword = (password: string): boolean => {
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[a-zA-Z\d@$!%*?&]{8,}$/;
    return passwordRegex.test(password);
  };

  // Validación de campo específico
  const validateField = (name: string, value: string): string => {
    if (!value || String(value).trim() === '') {
      return 'Este campo es obligatorio';
    }

    switch (name) {
      case 'nameOrganization':
        if (!isValidASCII(value)) {
          return 'Solo se permiten letras, números y espacios';
        }
        break;
      case 'addressOrganization':
        if (!isValidASCII(value)) {
          return 'Solo se permiten letras, números y espacios';
        }
        break;
      case 'phoneOrganization':
        if (!isValidPhone(value)) {
          return 'El teléfono debe tener entre 10 y 15 dígitos';
        }
        break;
      case 'emailOrganization':
      case 'adminEmail':
        if (!isValidEmail(value)) {
          return 'Formato de email inválido';
        }
        break;
      case 'adminPassword':
        if (!isValidPassword(value)) {
          return 'La contraseña debe tener mínimo 8 caracteres, incluir mayúsculas, minúsculas, números y caracteres especiales (@$!%*?&)';
        }
        break;
      case 'confirmPassword':
        if (!isValidPassword(value)) {
          return 'La contraseña debe tener mínimo 8 caracteres, incluir mayúsculas, minúsculas, números y caracteres especiales (@$!%*?&)';
        }
        break;
    }

    return '';
  };

  return {
    isValidASCII,
    isValidEmail,
    isValidPhone,
    isValidPassword,
    validateField
  };
};
