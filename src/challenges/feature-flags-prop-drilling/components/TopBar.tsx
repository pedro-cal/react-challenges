import type { Role } from "../types";

interface TopBarProps {
  role: Role;
  setRole: (role: Role) => void;
  canExport: boolean;
  onExport: () => void;
}

export function TopBar({ role, setRole, canExport, onExport }: TopBarProps) {
  return (
    <div style={styles.topBar}>
      <h2 style={styles.title}>Feature Flags Dashboard</h2>
      <div style={styles.controls}>
        <label style={styles.label}>
          Role:
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as Role)}
            style={styles.select}
          >
            <option value="admin">Admin</option>
            <option value="editor">Editor</option>
            <option value="viewer">Viewer</option>
          </select>
        </label>
        <button
          onClick={onExport}
          disabled={!canExport}
          style={{
            ...styles.button,
            ...(canExport ? styles.buttonEnabled : styles.buttonDisabled),
          }}
        >
          Export CSV
        </button>
      </div>
    </div>
  );
}

const styles = {
  topBar: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "1rem 2rem",
    backgroundColor: "#2c3e50",
    color: "white",
    borderBottom: "2px solid #34495e",
  },
  title: {
    margin: 0,
    fontSize: "1.5rem",
  },
  controls: {
    display: "flex",
    gap: "1rem",
    alignItems: "center",
  },
  label: {
    display: "flex",
    gap: "0.5rem",
    alignItems: "center",
  },
  select: {
    padding: "0.5rem",
    fontSize: "1rem",
    borderRadius: "4px",
    border: "1px solid #ccc",
  },
  button: {
    padding: "0.5rem 1rem",
    fontSize: "1rem",
    borderRadius: "4px",
    border: "none",
    cursor: "pointer",
  },
  buttonEnabled: {
    backgroundColor: "#27ae60",
    color: "white",
  },
  buttonDisabled: {
    backgroundColor: "#95a5a6",
    color: "#bdc3c7",
    cursor: "not-allowed",
  },
};
