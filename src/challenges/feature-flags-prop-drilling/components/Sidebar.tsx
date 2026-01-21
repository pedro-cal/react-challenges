import type { Role } from "../types";

interface SidebarProps {
  role: Role;
}

export function Sidebar({ role }: SidebarProps) {
  return (
    <div style={styles.sidebar}>
      <nav>
        <ul style={styles.navList}>
          <li style={styles.navItem}>Home</li>
          <li style={styles.navItem}>Users</li>
          {role === "admin" && <li style={styles.navItem}>Admin</li>}
        </ul>
      </nav>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "200px",
    backgroundColor: "#34495e",
    color: "white",
    padding: "1rem",
  },
  navList: {
    listStyle: "none",
    padding: 0,
    margin: 0,
  },
  navItem: {
    padding: "0.75rem 1rem",
    marginBottom: "0.5rem",
    backgroundColor: "#2c3e50",
    borderRadius: "4px",
    cursor: "pointer",
  },
};
