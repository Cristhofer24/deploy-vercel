import type { CreateUserInput, Role } from "./User-Type";

export interface TokenPayload {
  document_number: string;
  document_type: string;
  email: string;
  role: Role;
  organizationId: string;
}

export type HookResult = {
  userData: Partial<CreateUserInput>;
  userRole: Role | null;
  loading: boolean;
};

