import { apiAxios } from "./apiAxios";
import { getInstitutionId } from "@/utils/getInstitution";

export const getAllAttendance = async () => {
  try {
    const organizationId = getInstitutionId();
    if (!organizationId) {
      throw new Error("organizationId no encontrado en localStorage");
    }

    // ✅ Ajuste de la ruta para `[...path].ts`
    const response = await apiAxios.get(
      "/api/proxy/attendance/attendance/all"
    );

    const filtered = (response.data as any[]).filter(
      (att: any) => att.organizationId === organizationId
    );

    return filtered;
  } catch (error) {
    console.error("Error obteniendo asistencias:", error);
    throw error;
  }
};
