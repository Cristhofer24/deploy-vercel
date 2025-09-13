export type Role = 'ADMIN' | 'STUDENT' | 'TEACHER';

export type User = {
  email: string,
  password: string,
}


export interface UserList {
  userId: string;
  documentNumber: string;
  documentType: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  secondLastName?: string;
  email?: string;
  role: Role;
  active: boolean;
  registrationToken: string;
  registrationTokenExpiry: string;
  representativeEmail: string;
  organizationId: string;
  createdAt: string;
  updatedAt: string;
  images: UserImage[];
}

export interface UserImage {
  id: string;
  s3ImageKey: string;
  uploadDate: string;
  facialFeaturesJson: string;
  primary: boolean;
  user: {
    userId: string;
  };
}


interface BaseUserInput {
  fullName: string;
  role: Role;
  active: true;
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