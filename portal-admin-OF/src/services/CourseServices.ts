import { config } from "@/config";
import type { TCourse } from "@/type/CourseInterface";
import { getOrganizationId, getToken } from "@/utils/auth";

const BASE_URL = config.api.API_COURSE;
export async function uploadCourses(
  courses: Omit<TCourse, "courseid" | "createdAt" | "updatedAt">[]
) {
  const organizationId = getOrganizationId();
  const token = getToken();

  if (!organizationId) {
    throw new Error("No se encontróorganizationId en localStorage");
  }

  if (!token) {
    throw new Error("No se encontró token de autenticación");
  }

  const coursesWithOrganization = courses.map(course => ({
    ...course,
   organizationId,
  }));

  const response = await fetch(`${BASE_URL}/courses/savefile`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "api-key": config.ApiKeys.APIKEY,
      "Authorization": `Bearer ${token}`
    },
    body: JSON.stringify(coursesWithOrganization),
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || "Error al guardar cursos");
  }

  return await response.json();
}

export async function fetchAllCourses(): Promise<TCourse[]> {
  const organizationId = getOrganizationId();
  const token = getToken();

  if (!organizationId) {
    throw new Error("No se encontróorganizationId en localStorage");
  }

  if (!token) {
    throw new Error("No se encontró token de autenticación");
  }

  const response = await fetch(`${BASE_URL}/courses/all`, {
    headers: {
      'api-key': config.ApiKeys.APIKEY,
      'Authorization': `Bearer ${token}`,
    },
  });

  if (!response.ok) {
    throw new Error("Error al obtener cursos");
  }

  const allCourses: TCourse[] = await response.json();

  const filteredCourses = allCourses.filter(course => course.organizationId ===organizationId);

  return filteredCourses;
}
