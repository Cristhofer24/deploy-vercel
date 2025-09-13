import { createUser } from "@/services/User-Services";
import type { CreateUserInput } from "@/types/User-Type";

export async function handleStudentSubmit(form: any, userData: any, onNext: () => void) {
  const organizationId = userData.organizationId;

  if (!organizationId) {
    console.error("organizacion no encontrado en el token");
    return;
  }

  const studentToSave: CreateUserInput = {
    role: "STUDENT",
    active: true,
    email: userData.email || "",
    password: "Student1234*",
    documentNumber: userData.documentNumber || "",
    documentType: userData.documentType || "",
    firstName: form.firstName,
    middleName: form.secondName || undefined,
    lastName: form.lastName,
    secondLastName: form.secondLastName || undefined,
    representativeEmail: form.representativeEmail,
    organizationId,
  };

  const response = await createUser(studentToSave);

  localStorage.setItem("id", response.usuario.userId);
  localStorage.setItem("FirsName", response.usuario.firstName);
  localStorage.setItem("LastName", response.usuario.lastName);

  onNext();
}

