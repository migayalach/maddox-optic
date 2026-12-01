import type { User } from "../../types";

interface UserTableProps {
  users: User[];
  onStatusChange: (user: User) => void;
}

export default function UserTable({ users, onStatusChange }: UserTableProps) {
  return (
    <div className="space-y-3">
      {/* Vista móvil */}
      <div className="space-y-3 md:hidden">
        {users.length === 0 ? (
          <div className="card p-6 text-center text-gray-500">
            No hay usuarios registrados.
          </div>
        ) : (
          users.map((user) => (
            <div key={user.id_user} className="card space-y-3 p-4">
              <div>
                <p className="font-semibold text-slate-800">
                  {user.name_user}
                </p>
                <p className="break-all text-sm text-slate-500">
                  {user.email_user}
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="space-y-1">
                  <span
                    className={`badge ${
                      user.active_user
                        ? "badge-green"
                        : "badge-red"
                    }`}
                  >
                    {user.active_user ? "Activo" : "Desactivado"}
                  </span>
                  <p className="text-xs text-slate-500">
                    Registro:{" "}
                    {new Date(user.created_at).toLocaleDateString("es-BO")}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onStatusChange(user)}
                  className={`rounded-lg px-3 py-2 text-xs font-medium text-white transition-colors ${
                    user.active_user
                      ? "bg-red-600 hover:bg-red-700"
                      : "bg-green-600 hover:bg-green-700"
                  }`}
                >
                  {user.active_user ? "Desactivar" : "Activar"}
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Vista escritorio */}
      <div className="table-container hidden md:block">
        <table className="table-standard">
          <thead>
            <tr>
              <th>Nombre</th>
              <th>Correo electrónico</th>
              <th>Estado</th>
              <th>Fecha de registro</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={5} className="py-8 text-center text-gray-500">
                  No hay usuarios registrados.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id_user}>
                  <td className="font-medium text-slate-800">
                    {user.name_user}
                  </td>

                  <td className="text-slate-600">{user.email_user}</td>

                  <td>
                    <span
                      className={`badge ${
                        user.active_user
                          ? "badge-green"
                          : "badge-red"
                      }`}
                    >
                      {user.active_user ? "Activo" : "Desactivado"}
                    </span>
                  </td>

                  <td className="whitespace-nowrap text-slate-600">
                    {new Date(user.created_at).toLocaleDateString("es-BO")}
                  </td>

                  <td>
                    <button
                      type="button"
                      onClick={() => onStatusChange(user)}
                      className={`rounded-lg px-3 py-2 text-xs font-medium text-white transition-colors ${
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
    </div>
  );
}