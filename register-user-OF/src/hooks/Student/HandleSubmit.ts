import { useState } from "react";
import { handleStudentSubmit } from "./studentFormSubmit";
import { handleTeacherSubmit } from "../Teacher/TeacherForm";


export function useHandleStepSubmit(userData: any, userRole: string | undefined, form: any, validate: any, isEmailOnlyError: () => boolean, onNext: () => void) {
  const [saving, setSaving] = useState(false);
  const [saveError, setSaveError] = useState<string | null>(null);
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaveError(null);
    const isValid = validate(userRole);
    if (userRole === "TEACHER" && isEmailOnlyError()) {
      setSaving(false);
      onNext();
      return;
    }
    if (!isValid) return;
    if (!userRole || !userData) {
      setSaveError("No se pudo obtener la información requerida...");
      return;
    }

    setSaving(true);

    try {
      if (userRole === "STUDENT") {
        await handleStudentSubmit(form, userData, onNext);
      } else if (userRole === "TEACHER") {
        handleTeacherSubmit(form, userData, onNext);
      }
    } catch (error: any) {
      setSaveError(error.errorMessage || "Error al guardar");
    } finally {
      setSaving(false);
    }
  };

  return {
    saving,
    saveError,
    handleSubmit,
  };
}
