import { useState } from "react";

export function usePasswordValidation(password: string, confirmPassword: string) {
  const [error, setError] = useState("");

  const validate = () => {
    let valid = true;
    if (!confirmPassword.trim()) {
      setError("Debes confirmar la contraseña.");
      valid = false;
    } else if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      valid = false;
    } else {
      setError("");
    }
    return valid;
  };

  return {
    confirmPasswordError: error,
    validateConfirmPassword: validate,
  };
}
