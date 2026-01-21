import type { User, Flags } from "../types";
import { UsersTable } from "../components/UsersTable";

interface UsersPageProps {
  users: User[];
  flags: Flags;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export function UsersPage({ users, flags, onEdit, onDelete }: UsersPageProps) {
  return (
    <div style={styles.page}>
      <h2 style={styles.title}>Users</h2>
      <UsersTable
        users={users}
        flags={flags}
        onEdit={onEdit}
        onDelete={onDelete}
      />
    </div>
  );
}

const styles = {
  page: {
    padding: "2rem",
  },
  title: {
    marginTop: 0,
    marginBottom: "1.5rem",
    color: "#2c3e50",
  },
};
