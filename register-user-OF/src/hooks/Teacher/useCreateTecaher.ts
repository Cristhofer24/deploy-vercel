import { useState } from "react";
import { createUser } from "@/services/User-Services";
import type { CreateUserInput } from "@/types/User-Type";

export function useCreateTeacher(onSuccess: () => void) {
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);

  const submit = async (form: { email: string; password: string }) => {
    const raw = localStorage.getItem("teacherData");
    if (!raw) {
      setSaveError("No se encontraron los datos del docente.");
      return;
    }

    let teacherBase: Partial<CreateUserInput>;
    try {
      teacherBase = JSON.parse(raw);
    } catch {
      setSaveError("Datos corruptos en localStorage.");
      return;
    }

    if (!teacherBase || typeof teacherBase.documentNumber !== 'string') {
      setSaveError('Falta el campo requerido: documentNumber');
      return;
    }
    if (!teacherBase || typeof teacherBase.documentType !== 'string') {
      setSaveError('Falta el campo requerido: documentType');
      return;
    }
    if (!teacherBase || typeof teacherBase.firstName !== 'string') {
      setSaveError('Falta el campo requerido: firstName');
      return;
    }
    if (!teacherBase || typeof teacherBase.lastName !== 'string') {
      setSaveError('Falta el campo requerido: lastName');
      return;
    }
    if (!teacherBase || teacherBase.active !== true) {
      setSaveError('El campo "active" debe ser true.');
      return;
    }

    const teacherToSave: CreateUserInput = {
      documentNumber: teacherBase.documentNumber as string,
      documentType: teacherBase.documentType as string,
      firstName: teacherBase.firstName as string,
      lastName: teacherBase.lastName as string,
      middleName: teacherBase.middleName,
      secondLastName: teacherBase.secondLastName,
      active: true,
      role: "TEACHER",
      email: form.email,
      password: form.password,
      representativeEmail: teacherBase.representativeEmail,
      organizationId: teacherBase.organizationId || "",
    };

    setSaving(true);
    setSaveError(null);

    try {
      const response = await createUser(teacherToSave);
      localStorage.setItem("id", response.usuario.userId);
      localStorage.setItem("FirsName", response.usuario.firstName);
      localStorage.setItem("LastName", response.usuario.lastName);
      localStorage.removeItem("teacherData");
      setSaving(false);
      onSuccess();
    } catch (err: any) {
      setSaving(false);
      setSaveError(err?.errorMessage || "Error al crear usuario");
    }
  };

  return {
    submit,
    saving,
    saveError,
  };
}
