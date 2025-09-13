import type { User } from './user-interface';
import type { email, sendMail } from './sendMail';
import type { UserList } from './interface-user';

export interface IAuthService {
  loginUser(payload: User): Promise<IApiResponse<any>>;
  logoutUser(): Promise<void>;
  getCurrentUser(): Promise<IApiResponse<any>>;
}

export interface IuserList {
  getAllUsers(): Promise<UserList[]>;
}

export interface UserOptions {
  role?: string;
  filterByName?: string;
}

export interface IEmailService {
  sendEmail(params: email): Promise<any>;
}

export interface ISendEmailService {
  sendEmail(params: sendMail): Promise<any>;
}

export interface IApiResponse<T> {
  data?: T;
  error?: {
    message: string;
    code?: string;
    status?: number;
  };
} 