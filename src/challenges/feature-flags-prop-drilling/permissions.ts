import type { Role, Flags } from "./types";

export const ROLE_FLAGS: Record<Role, Flags> = {
  admin: {
    canExport: true,
    canEdit: true,
    canDelete: true,
  },
  editor: {
    canExport: true,
    canEdit: true,
    canDelete: false,
  },
  viewer: {
    canExport: false,
    canEdit: false,
    canDelete: false,
  },
};
