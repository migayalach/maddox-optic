import { NavLink, Outlet, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

const navigation = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "Pacientes", path: "/patients" },
  { name: "Pedidos", path: "/orders" },
  { name: "Personal", path: "/users" },
  { name: "Mi perfil", path: "/profile" },
];

export default function MainLayout() {
  const navigate = useNavigate();
  const [userName, setUserName] = useState("Usuario");

  useEffect(() => {
    const loadUser = async () => {
      const {
        data: { user },
      } = await supabase.auth.getUser();

      if (!user) return;

      const { data } = await supabase
        .from("users")
        .select("name_user")
        .eq("id_user", user.id)
        .single();

      if (data) setUserName(data.name_user);
    };

    loadUser();

    const handleProfileUpdate = (event: Event) => {
      const customEvent = event as CustomEvent<string>;
      setUserName(customEvent.detail);
    };

    window.addEventListener("profile-updated", handleProfileUpdate);

    return () => {
      window.removeEventListener("profile-updated", handleProfileUpdate);
    };
  }, []);

  const handleLogout = async () => {
    const { error } = await supabase.auth.signOut();

    if (error) {
      console.error("Error al cerrar sesión:", error.message);
      return;
    }

    navigate("/", { replace: true });
  };

  return (
    <div className="flex min-h-screen bg-gray-100">
      <aside className="flex w-64 flex-col bg-slate-900 text-white">
        <div className="border-b border-slate-700 p-6">
          <h1 className="text-2xl font-bold">MADOX</h1>
          <p className="mt-1 text-sm text-slate-400">
            Sistema de gestión óptica
          </p>
        </div>

        <nav className="flex-1 space-y-2 p-4">
          {navigation.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `block rounded-lg px-4 py-3 transition ${
                  isActive
                    ? "bg-blue-600 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`
              }
            >
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="border-t border-slate-700 p-4">
          <p className="mb-3 text-sm font-medium text-white">{userName}</p>

          <button
            onClick={handleLogout}
            className="w-full rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
          >
            Cerrar sesión
          </button>

          <p className="mt-4 text-sm text-slate-400">Madox Óptica</p>
        </div>
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <main className="flex-1">
          <Outlet />
        </main>

        <footer className="border-t border-gray-200 bg-white px-6 py-4 text-center">
          <p className="text-sm text-gray-500">
            © 2026 Madox - Sistema de gestión óptica
          </p>
        </footer>
      </div>
    </div>
  );
}
