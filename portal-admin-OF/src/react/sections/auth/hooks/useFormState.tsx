import { useState } from 'react';

export function useFormState() {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  return {
    loading,
    setLoading,
    showPassword,
    setShowPassword,
    errorMessage,
    setErrorMessage,
  };
}
