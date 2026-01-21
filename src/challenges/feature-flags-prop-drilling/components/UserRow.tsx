import type { User } from "../types";

interface UserRowProps {
  user: User;
  canEdit: boolean;
  canDelete: boolean;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export function UserRow({
  user,
  canEdit,
  canDelete,
  onEdit,
  onDelete,
}: UserRowProps) {
  const handleEdit = () => {
    if (canEdit) {
      onEdit(user.id);
    } else {
      alert("Not allowed");
    }
  };

  const handleDelete = () => {
    if (canDelete) {
      onDelete(user.id);
    } else {
      alert("Not allowed");
    }
  };

  return (
    <tr style={styles.row}>
      <td style={styles.cell}>{user.name}</td>
      <td style={styles.cell}>{user.email}</td>
      <td style={styles.cell}>
        <button
          onClick={handleEdit}
          disabled={!canEdit}
          style={{
            ...styles.button,
            ...(canEdit ? styles.editButton : styles.disabledButton),
          }}
        >
          Edit
        </button>
        <button
          onClick={handleDelete}
          disabled={!canDelete}
          style={{
            ...styles.button,
            ...(canDelete ? styles.deleteButton : styles.disabledButton),
          }}
        >
          Delete
        </button>
      </td>
    </tr>
  );
}

const styles = {
  row: {
    borderBottom: "1px solid #ddd",
  },
  cell: {
    padding: "1rem",
  },
  button: {
    padding: "0.5rem 1rem",
    marginRight: "0.5rem",
    fontSize: "0.9rem",
    borderRadius: "4px",
    border: "none",
    cursor: "pointer",
  },
  editButton: {
    backgroundColor: "#3498db",
    color: "white",
  },
  deleteButton: {
    backgroundColor: "#e74c3c",
    color: "white",
  },
  disabledButton: {
    backgroundColor: "#bdc3c7",
    color: "#7f8c8d",
    cursor: "not-allowed",
  },
};
