import { useEffect, useState } from "react";
import Header from "./components/Header";
import UserForm from "./components/UserForm";
import API from "./services/api";
import type { User } from "./types/user";
import "./App.css";

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);

  // READ - Get all users
  const fetchUsers = async () => {
    try {
      const response = await API.get<User[]>("/users");
      setUsers(response.data);
    } catch (error) {
      console.error("Error fetching users:", error);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // CREATE and UPDATE
  const saveUser = async (user: Omit<User, "id">) => {
    try {
      if (selectedUser) {
        await API.put(`/users/${selectedUser.id}`, user);
      } else {
        await API.post("/users", user);
      }

      setSelectedUser(null);
      fetchUsers();
    } catch (error) {
      console.error("Error saving user:", error);
      alert("Unable to save user");
    }
  };

  // DELETE
  const deleteUser = async (id: number) => {
    if (!window.confirm("Are you sure you want to delete this user?")) {
      return;
    }

    try {
      await API.delete(`/users/${id}`);
      fetchUsers();
    } catch (error) {
      console.error("Error deleting user:", error);
      alert("Unable to delete user");
    }
  };

  return (
    <div>
      <Header />

      <main className="container">
        <UserForm
          key={selectedUser?.id ?? "new"}
          onSubmit={saveUser}
          selectedUser={selectedUser}
          onCancel={() => setSelectedUser(null)}
        />

        <h3>User List</h3>

        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>
                  <button onClick={() => setSelectedUser(user)}>
                    Edit
                  </button>

                  <button onClick={() => deleteUser(user.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {users.length === 0 && (
              <tr>
                <td colSpan={4}>No users found</td>
              </tr>
            )}
          </tbody>
        </table>
      </main>
    </div>
  );
}

export default App;