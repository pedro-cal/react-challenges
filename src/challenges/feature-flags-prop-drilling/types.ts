export type Role = "admin" | "editor" | "viewer";

export interface Flags {
  canExport: boolean;
  canEdit: boolean;
  canDelete: boolean;
}

export interface User {
  id: number;
  name: string;
  email: string;
}
