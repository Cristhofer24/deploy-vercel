export type Role = 'ADMIN' | 'STUDENT' | 'TEACHER';

interface BaseUserInput {
  documentNumber: string;
  documentType: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  secondLastName?: string;
  role: Role;
  active: true;
  organizationId: string;
}

export interface StudentUserInput extends BaseUserInput {
  role: 'STUDENT';
  email?: string;
  password?: string;
  representativeEmail: string;
}

export interface TeacherUserInput extends BaseUserInput {
  role: 'TEACHER';
  email: string;
  password: string;
  representativeEmail?: string;
}

export interface AdminUserInput extends BaseUserInput {
  role: 'ADMIN';
  email: string;
  password: string;
  representativeEmail: string;
}

export type CreateUserInput =
  | StudentUserInput
  | TeacherUserInput
  | AdminUserInput;
