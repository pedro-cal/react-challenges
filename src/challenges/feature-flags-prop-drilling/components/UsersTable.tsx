import type { User, Flags } from "../types";
import { UserRow } from "./UserRow";

interface UsersTableProps {
  users: User[];
  flags: Flags;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export function UsersTable({
  users,
  flags,
  onEdit,
  onDelete,
}: UsersTableProps) {
  return (
    <table style={styles.table}>
      <thead>
        <tr style={styles.headerRow}>
          <th style={styles.headerCell}>Name</th>
          <th style={styles.headerCell}>Email</th>
          <th style={styles.headerCell}>Actions</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <UserRow
            key={user.id}
            user={user}
            canEdit={flags.canEdit}
            canDelete={flags.canDelete}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </tbody>
    </table>
  );
}

const styles = {
  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
    backgroundColor: "white",
  },
  headerRow: {
    backgroundColor: "#34495e",
    color: "white",
  },
  headerCell: {
    padding: "1rem",
    textAlign: "left" as const,
  },
};
