import { useState } from "react";
import type { User } from "../types/user";

interface UserFormProps {
  onSubmit: (user: Omit<User, "id">) => void;
  selectedUser: User | null;
  onCancel: () => void;
}

function UserForm({
  onSubmit,
  selectedUser,
  onCancel,
}: UserFormProps) {
  const [name, setName] = useState(selectedUser?.name || "");
  const [email, setEmail] = useState(selectedUser?.email || "");

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!name.trim() || !email.trim()) {
      alert("Please enter name and email");
      return;
    }

    onSubmit({ name, email });
    setName("");
    setEmail("");
  };

  return (
    <form onSubmit={handleSubmit} className="user-form">
      <h3>{selectedUser ? "Update User" : "Add New User"}</h3>

      <input
        type="text"
        placeholder="Enter name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="email"
        placeholder="Enter email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <button type="submit">
        {selectedUser ? "Update User" : "Add User"}
      </button>

      {selectedUser && (
        <button type="button" onClick={onCancel}>
          Cancel
        </button>
      )}
    </form>
  );
}

export default UserForm;