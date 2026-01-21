import { useState } from "react";
import type { Role, User } from "./types";
import { ROLE_FLAGS } from "./permissions";
import { Layout } from "./components/Layout";

const INITIAL_USERS: User[] = [
  { id: 1, name: "Alice Johnson", email: "alice@example.com" },
  { id: 2, name: "Bob Smith", email: "bob@example.com" },
  { id: 3, name: "Carol White", email: "carol@example.com" },
];

export function FeatureFlagsPropDrilling() {
  const [role, setRole] = useState<Role>("viewer");
  const [users, setUsers] = useState<User[]>(INITIAL_USERS);

  const flags = ROLE_FLAGS[role];

  const handleExport = () => {
    console.log("Exported CSV");
    alert("Exported CSV");
  };

  const handleEdit = (id: number) => {
    console.log(`Edit user ${id}`);
    alert(`Edit user ${id}`);
  };

  const handleDelete = (id: number) => {
    setUsers((prev) => prev.filter((user) => user.id !== id));
    console.log(`Deleted user ${id}`);
    alert(`Deleted user ${id}`);
  };

  return (
    <Layout
      role={role}
      setRole={setRole}
      flags={flags}
      users={users}
      onExport={handleExport}
      onEdit={handleEdit}
      onDelete={handleDelete}
    />
  );
}
