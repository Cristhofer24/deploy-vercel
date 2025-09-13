import Container from "@/components/ui/reusable-react/Container";
import TextInputWithError from "@/components/ui/reusable-react/TextInputErros";
import SubmitButton from "@/components/ui/reusable-react/ButtonSubmit";
import type { StepsdataProps } from "@/types/interfaceSteps";
import { useStepsForm } from "@/hooks/hookValitations";
import { usePasswordValidation } from "@/hooks/Teacher/usePasswordvalidations";
import { useCreateTeacher } from "@/hooks/Teacher/useCreateTecaher";
import { useLoadTeacherData } from "@/hooks/Teacher/useLoadTecaher";
export default function StepAccount({ onNext }: StepsdataProps) {
  const {
    form,
    touched: touchedBase,
    submitted,
    errors,
    handleChange,
    handleBlur,
    validate,
    setFieldValue,
  } = useStepsForm({
    email: "",
    password: "",
    confirmPassword: "",
  });

  const { confirmPasswordError, validateConfirmPassword } = usePasswordValidation(
    form.password,
    form.confirmPassword
  );

  useLoadTeacherData((email) => setFieldValue("email", email));
  const { submit, saving, saveError } = useCreateTeacher(onNext);

  const touched = {
    email: touchedBase.email ?? false,
    password: touchedBase.password ?? false,
    confirmPassword: touchedBase.confirmPassword ?? false,
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = validate() && validateConfirmPassword();
    if (!isValid) return;

    await submit({ email: form.email, password: form.password });
  };

  return (
    <Container>
      <form className="w-full max-w-md mx-auto" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-5">
          <TextInputWithError
            id="email"
            label="Correo electrónico"
            type="email"
            value={form.email}
            onChange={handleChange("email")}
            onBlur={handleBlur("email")}
            error={!!errors.email && (touched.email || submitted)}
            errorMessage={errors.email}
          />
          <TextInputWithError
            id="password"
            label="Contraseña"
            type="password"
            value={form.password}
            onChange={handleChange("password")}
            onBlur={handleBlur("password")}
            error={!!errors.password && (touched.password || submitted)}
            errorMessage={errors.password}
          />
          <TextInputWithError
            id="confirmPassword"
            label="Confirmar contraseña"
            type="password"
            value={form.confirmPassword}
            onChange={handleChange("confirmPassword")}
            onBlur={handleBlur("confirmPassword")}
            error={!!confirmPasswordError && (touched.confirmPassword || submitted)}
            errorMessage={confirmPasswordError}
          />

          {saveError && (
            <span className="text-red-500 text-sm text-center">{saveError}</span>
          )}

          <SubmitButton label={saving ? "Guardando..." : "Siguiente"} />
        </div>
      </form>
    </Container>
  );
}
