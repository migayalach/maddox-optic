import type { User } from "../../types";

interface UserTableProps {
  users: User[];
  onStatusChange: (user: User) => void;
}

export default function UserTable({ users, onStatusChange }: UserTableProps) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200">
      <table className="w-full text-sm text-left">
        <thead className="bg-gray-100 text-gray-700">
          <tr>
            <th className="px-4 py-3">Nombre</th>
            <th className="px-4 py-3">Correo electrónico</th>
            <th className="px-4 py-3">Estado</th>
            <th className="px-4 py-3">Fecha de registro</th>
            <th className="px-4 py-3">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={5} className="px-4 py-6 text-center text-gray-500">
                No hay usuarios registrados.
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <tr key={user.id_user} className="border-t border-gray-200">
                <td className="px-4 py-3">{user.name_user}</td>
                <td className="px-4 py-3">{user.email_user}</td>

                <td className="px-4 py-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-medium ${
                      user.active_user
                        ? "bg-green-100 text-green-700"
                        : "bg-red-100 text-red-700"
                    }`}
                  >
                    {user.active_user ? "Activo" : "Desactivado"}
                  </span>
                </td>

                <td className="px-4 py-3">
                  {new Date(user.created_at).toLocaleDateString("es-BO")}
                </td>

                <td className="px-4 py-3">
                  <button
                    onClick={() => onStatusChange(user)}
                    className={`rounded-lg px-3 py-2 text-white ${
                      user.active_user
                        ? "bg-red-600 hover:bg-red-700"
                        : "bg-green-600 hover:bg-green-700"
                    }`}
                  >
                    {user.active_user ? "Desactivar" : "Activar"}
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
