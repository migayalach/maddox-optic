import type { User } from "../../types";

interface UserDeleteProps {
  user: User;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function UserDelete({
  user,
  onConfirm,
  onCancel,
}: UserDeleteProps) {
  const action = user.active_user ? "desactivar" : "activar";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl">
        <h2 className="mb-3 text-xl font-semibold text-gray-800">
          {user.active_user ? "Desactivar usuario" : "Activar usuario"}
        </h2>

        <p className="mb-6 text-gray-600">
          ¿Estás seguro de que deseas {action} a{" "}
          <strong>{user.name_user}</strong>?
        </p>

        <div className="flex justify-end gap-3">
          <button
            onClick={onCancel}
            className="rounded-lg border border-gray-300 px-4 py-2 text-gray-700 hover:bg-gray-100"
          >
            Cancelar
          </button>

          <button
            onClick={onConfirm}
            className={`rounded-lg px-4 py-2 text-white ${
              user.active_user
                ? "bg-red-600 hover:bg-red-700"
                : "bg-green-600 hover:bg-green-700"
            }`}
          >
            {user.active_user ? "Desactivar" : "Activar"}
          </button>
        </div>
      </div>
    </div>
  );
}
