import { getInstitutionId } from "@/utils/getInstitution";
import { apiAxios } from "./apiAxios";

export const patchAttendanceStatus = async ({
    attendanceId,
    studentId,
    courseId,
    date,
    status,
}: {
    attendanceId: string;
    studentId: string;
    courseId: string;
    date: string;
    status: string;
}) => {
    const organizationId = getInstitutionId();
    if (!organizationId) throw new Error("ID de institución no encontrado");

    const res = await apiAxios.patch(
        "/api/proxy/attendance/attendance/present",
        {
            attendanceId,
            studentId,
            courseId,
            date,
            status,
            organizationId,
        }
    );

    return res.data;
};
