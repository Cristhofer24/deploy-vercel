import { useState } from "react";

function toUpperLettersOnly(value: string) {
  return value
    .replace(/[^A-Za-zÁÉÍÓÚáéíóúÑñÜü\s]/g, "")
    .replace(/\s+/g, ' ')
    .trim()
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
    .join(' ');
}

function isValidEmail(email: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function useStepsForm(initialState: any) {
  const [form, setForm] = useState(initialState);
  const [touched, setTouched] = useState(() => {
    const obj: any = {};
    Object.keys(initialState).forEach(k => obj[k] = false);
    return obj;
  });
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  const handleChange = (field: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value;
    if (["firstName", "secondName", "lastName", "secondLastName"].includes(field)) {
      value = toUpperLettersOnly(value);
    }
    setForm((f: any) => ({ ...f, [field]: value }));
  };

  const handleBlur = (field: string) => () => {
    setTouched((t: any) => ({ ...t, [field]: true }));
  };

  const validate = (role?: string) => {
    setSubmitted(true);
    const newErrors: { [key: string]: string } = {};
    if (form.firstName !== undefined && form.firstName.trim() === "") {
      newErrors.firstName = "El primer nombre es obligatorio.";
    }
    if (form.lastName !== undefined && form.lastName.trim() === "") {
      newErrors.lastName = "El primer apellido es obligatorio.";
    }
    if (role === "STUDENT" && form.representativeEmail !== undefined) {
      if (!form.representativeEmail || form.representativeEmail.trim() === "") {
        newErrors.representativeEmail = "El correo electrónico es obligatorio.";
      } else if (!isValidEmail(form.representativeEmail)) {
        newErrors.representativeEmail = "Correo electrónico no válido.";
      }
    }
    if (form.email !== undefined) {
      if (!form.email || form.email.trim() === "") {
        newErrors.email = "El correo electrónico es obligatorio.";
      } else if (!isValidEmail(form.email)) {
        newErrors.email = "Correo electrónico no válido.";
      }
    }
    if (form.password !== undefined) {
      if (!form.password || form.password.trim() === "") {
        newErrors.password = "La contraseña es obligatoria.";
      } else if (form.password.length < 8) {
        newErrors.password = "La contraseña debe tener al menos 8 caracteres.";
      }
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  return {
    form,
    touched,
    submitted,
    errors,
    handleChange,
    handleBlur,
    validate,
    setFieldValue: (field: string, value: any) => setForm((f: any) => ({ ...f, [field]: value })),
  };
}


