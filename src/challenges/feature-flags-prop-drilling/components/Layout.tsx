import type { Role, Flags, User } from "../types";
import { TopBar } from "./TopBar";
import { Sidebar } from "./Sidebar";
import { UsersPage } from "../pages/UsersPage";

interface LayoutProps {
  role: Role;
  setRole: (role: Role) => void;
  flags: Flags;
  users: User[];
  onExport: () => void;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
}

export function Layout({
  role,
  setRole,
  flags,
  users,
  onExport,
  onEdit,
  onDelete,
}: LayoutProps) {
  return (
    <div style={styles.container}>
      <TopBar
        role={role}
        setRole={setRole}
        canExport={flags.canExport}
        onExport={onExport}
      />
      <div style={styles.body}>
        <Sidebar role={role} />
        <main style={styles.main}>
          <UsersPage
            users={users}
            flags={flags}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        </main>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column" as const,
    height: "100vh",
    backgroundColor: "#ecf0f1",
  },
  body: {
    display: "flex",
    flex: 1,
    overflow: "hidden",
  },
  main: {
    flex: 1,
    overflow: "auto",
  },
};
