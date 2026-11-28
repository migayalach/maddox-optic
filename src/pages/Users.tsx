import { useEffect, useState } from "react";
import {
  createUser,
  getUsers,
  updateUserStatus,
} from "../services/userService";
import type { User } from "../types/user";
import { UserDelete, UserTable, UserForm } from "../components";

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUser, setSelectedUser] = useState<User | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [updating, setUpdating] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadUsers = async () => {
    try {
      setError("");
      const data = await getUsers();
      setUsers(data);
    } catch (err) {
      console.error("Error al cargar usuarios:", err);
      setError("No se pudieron cargar los usuarios.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleCreateUser = async (data: {
    name_user: string;
    email_user: string;
    phone_user: string;
  }) => {
    try {
      setCreating(true);
      setError("");
      setSuccess("");

      await createUser(data);

      setShowForm(false);
      setSuccess("Usuario creado correctamente.");
      await loadUsers();
    } catch (err) {
      console.error("Error al crear usuario:", err);
      setError(
        err instanceof Error ? err.message : "No se pudo crear el usuario.",
      );
    } finally {
      setCreating(false);
    }
  };

  const handleStatusChange = async () => {
    if (!selectedUser) return;

    try {
      setUpdating(true);
      setError("");
      setSuccess("");

      await updateUserStatus(selectedUser.id_user, !selectedUser.active_user);

      setSelectedUser(null);
      setSuccess("Estado del usuario actualizado correctamente.");
      await loadUsers();
    } catch (err) {
      console.error("Error al actualizar usuario:", err);
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo actualizar el estado del usuario.",
      );
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-800">
          Gestión de usuarios
        </h1>

        <button
          onClick={() => {
            setError("");
            setSuccess("");
            setShowForm(true);
          }}
          className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
        >
          Nuevo usuario
        </button>
      </div>

      {error && (
        <p className="mb-4 rounded-lg bg-red-100 p-3 text-red-700">{error}</p>
      )}

      {success && (
        <p className="mb-4 rounded-lg bg-green-100 p-3 text-green-700">
          {success}
        </p>
      )}

      {loading ? (
        <p className="text-gray-500">Cargando usuarios...</p>
      ) : (
        <UserTable users={users} onStatusChange={setSelectedUser} />
      )}

      {showForm && (
        <UserForm
          onSubmit={handleCreateUser}
          onCancel={() => setShowForm(false)}
        />
      )}

      {selectedUser && (
        <UserDelete
          user={selectedUser}
          onConfirm={handleStatusChange}
          onCancel={() => setSelectedUser(null)}
        />
      )}

      {creating && <p className="mt-4 text-gray-500">Creando usuario...</p>}

      {updating && (
        <p className="mt-4 text-gray-500">Actualizando usuario...</p>
      )}
    </div>
  );
}
