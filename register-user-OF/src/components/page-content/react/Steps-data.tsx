import SubmitButton from "@/components/ui/reusable-react/ButtonSubmit";
import Container from "@/components/ui/reusable-react/Container";
import FloatingInput from "@/components/ui/reusable-react/FloatingInput";
import type { StepsdataProps } from "@/types/interfaceSteps";
import { useTokenUserData } from "@/hooks/useToken";
import { useHandleStepSubmit } from "@/hooks/Student/HandleSubmit";
import { useStepFormValidation } from "@/hooks/Student/useStepFormValidations";
export default function Stepsdata({ onNext }: StepsdataProps) {
  const { userData, userRole, loading: tokenLoading } = useTokenUserData();
  const {
    form,
    touched,
    submitted,
    errors,
    handleChange,
    handleBlur,
    validate,
    isEmailOnlyError,
  } = useStepFormValidation(userRole ?? undefined);
  const {
    saving,
    saveError,
    handleSubmit,
  } = useHandleStepSubmit(userData, userRole ?? undefined, form, validate, isEmailOnlyError, onNext);
  return (
    <Container>
      <form className="w-full max-w-md mx-auto" onSubmit={handleSubmit}>
        <div className="flex flex-col gap-5">
          <div>
            <FloatingInput
              id="firstName"
              type="text"
              value={form.firstName}
              onChange={handleChange("firstName")}
              onBlur={handleBlur("firstName")}
              error={!!errors.firstName && (touched.firstName || submitted)}
            >
              Primer Nombre *
            </FloatingInput>
            {errors.firstName && (touched.firstName || submitted) && (
              <span className="text-red-500 text-xs">{errors.firstName}</span>
            )}
          </div>
          <div>
            <FloatingInput
              id="secondName"
              type="text"
              value={form.secondName}
              onChange={handleChange("secondName")}
              error={false}
            >
              Segundo Nombre
            </FloatingInput>
          </div>
          <div>
            <FloatingInput
              id="lastName"
              type="text"
              value={form.lastName}
              onChange={handleChange("lastName")}
              onBlur={handleBlur("lastName")}
              error={!!errors.lastName && (touched.lastName || submitted)}
            >
              Primer Apellido *
            </FloatingInput>
            {errors.lastName && (touched.lastName || submitted) && (
              <span className="text-red-500 text-xs">{errors.lastName}</span>
            )}
          </div>

          <div>
            <FloatingInput
              id="secondLastName"
              type="text"
              value={form.secondLastName}
              onChange={handleChange("secondLastName")}
              error={false}
            >
              Segundo Apellido
            </FloatingInput>
          </div>

          {userRole === "STUDENT" && (
            <div>
              <FloatingInput
                id="representative-email"
                type="email"
                value={form.representativeEmail}
                onChange={handleChange("representativeEmail")}
                onBlur={handleBlur("representativeEmail")}
                error={!!errors.representativeEmail && (touched.representativeEmail || submitted)}
              >
                Correo electrónico del representante
              </FloatingInput>
              {errors.representativeEmail && (touched.representativeEmail || submitted) && (
                <span className="text-red-500 text-xs">{errors.representativeEmail}</span>
              )}
            </div>
          )}

          <SubmitButton
            label="Siguiente"
          />
        </div>
      </form>
    </Container>
  );
}
