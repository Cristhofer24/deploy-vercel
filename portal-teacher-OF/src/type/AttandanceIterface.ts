export interface Attendance {
    attendanceId: string;
    courseId: string;
    studentId: string;
    teacherId: string;
    date: string;
    time: string;
    status: "PRESENT" | "ABSENT" | "LATE" | string;
    firstName: string;
    lastName: string;
    s3ImageKey: string;
    organizationId: string;
}