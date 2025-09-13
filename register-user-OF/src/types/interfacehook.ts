import type { CreateUserInput } from "./User-Type";

export interface UseCreateUserReturn {
    saving: boolean;
    saveError: string | null;
    createNewUser: (data: CreateUserInput) => Promise<{ success: boolean; data?: any }>;
  }