import type { ManagedProject } from "@/types/project";

export type ManagedRole = "admin" | "user";

export interface ManagedAdminUser {
  id: string;
  name: string;
  email: string;
  role: ManagedRole;
  banned: boolean;
  banReason: string | null;
  banExpires: string | null;
  twoFactorEnabled: boolean;
  createdAt: string;
}

export interface ProjectsResponse {
  projects?: ManagedProject[];
  error?: string;
  warning?: string;
  deleted?: boolean;
}

export interface UsersResponse {
  users?: ManagedAdminUser[];
  user?: ManagedAdminUser;
  deleted?: boolean;
  error?: string;
}
