export interface Course {
  courseId: string;
  nameCourse: string;
  codeCourse: string;
  teacherId: string | null;
  acctive: boolean;
  schoolYear: string;
  createdAt: string;
  updatedAt: string | null;
  organizationId: string;
}
