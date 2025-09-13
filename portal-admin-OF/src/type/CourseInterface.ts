export interface TCourse {
  courseId?: string;
  nameCourse: string;
  codeCourse: string;
  teacherId?: string | null;
  organizationId?: string;
  active?: boolean;
  schoolYear: string;
  createdAt?: string;
  updatedAt?: string;
}
