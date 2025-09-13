import { useState } from 'react';
import { useValidation } from './useValidation';

interface FormErrors {
  [key: string]: string;
}

export const useForm = (initialValues: any) => {
  const [formData, setFormData] = useState(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const { validateField } = useValidation();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    
    // Limpiar error cuando el usuario empiece a escribir
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validateForm = (): boolean => {
    const requiredFields = ['nameOrganization', 'addressOrganization', 'phoneOrganization', 'emailOrganization', 'adminEmail', 'adminPassword', 'confirmPassword'];
    const newErrors: FormErrors = {};
    let isValid = true;

    requiredFields.forEach(field => {
      const error = validateField(field, formData[field as keyof typeof formData]);
      if (error) {
        newErrors[field] = error;
        isValid = false;
      }
    });

    // Validar que las contraseñas coincidan
    if (formData.adminPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Las contraseñas no coinciden';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const resetForm = () => {
    setFormData(initialValues);
    setErrors({});
  };

  return { formData, handleChange, validateForm, errors, resetForm };
};
