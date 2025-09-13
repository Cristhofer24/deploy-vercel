import { getInstitutionId } from "@/utils/getInstitution";
import type { Course } from "@/type/InterfaceCourse";
import { apiAxios } from "./apiAxios";

export const getAllCourses = async (): Promise<Course[]> => {
  const res = await apiAxios.get("/api/proxy/courses/courses/all");

  const data = res.data as Course[];
  const organizationId = getInstitutionId();

  return data.filter((course) => course.organizationId === organizationId);
};
