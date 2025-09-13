export function handleTeacherSubmit(form: any, userData: any, onNext: () => void) {
  const organizationId = userData.organizationId;

  if (!organizationId) {
    console.error(" organizacion no encontrado en el token");
    return;
  }

  const teacherPartialData = {
    role: "TEACHER",
    active: true,
    email: userData.email || "",
    documentNumber: userData.documentNumber || "",
    documentType: userData.documentType || "",
    firstName: form.firstName,
    middleName: form.secondName || undefined,
    lastName: form.lastName,
    secondLastName: form.secondLastName || undefined,
    organizationId,
  };

  localStorage.setItem("teacherData", JSON.stringify(teacherPartialData));

  onNext();
}
