import { useStepsForm } from "@/hooks/hookValitations";
import type { Role } from "@/types/User-Type";

export function useStepFormValidation(userRole?: Role) {
  const {
    form,
    touched,
    submitted,
    errors,
    handleChange,
    handleBlur,
    validate,
  } = useStepsForm({
    firstName: "",
    secondName: "",
    lastName: "",
    secondLastName: "",
    representativeEmail: "",
  });

  const isEmailOnlyError = (): boolean => {
    return (
      userRole === "TEACHER" &&
      Object.keys(errors).length === 1 &&
      !!errors.representativeEmail
    );
  };

  return {
    form,
    touched,
    submitted,
    errors,
    handleChange,
    handleBlur,
    validate,
    isEmailOnlyError,
  };
}
