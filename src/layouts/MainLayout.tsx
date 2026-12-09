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
  const [menuOpen, setMenuOpen] = useState(false);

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

  const renderNavigation = () => (
    <nav className="flex-1 space-y-2 p-4">
      {navigation.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          onClick={() => setMenuOpen(false)}
          className={({ isActive }) =>
            `block rounded-lg px-4 py-3 transition-colors ${
              isActive
                ? "bg-slate-700 text-white"
                : "text-slate-300 hover:bg-slate-700 hover:text-white"
            }`
          }
        >
          {item.name}
        </NavLink>
      ))}
    </nav>
  );

  const renderSidebarFooter = () => (
    <div className="border-t border-slate-700 p-4">
      <p className="mb-3 truncate text-sm font-medium text-white">
        {userName}
      </p>

      <button
        onClick={handleLogout}
        className="w-full rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-700"
      >
        Cerrar sesión
      </button>

      <p className="mt-4 text-sm text-slate-300">Maddox Óptica</p>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Menú lateral para escritorio */}
      <aside className="hidden w-64 shrink-0 flex-col bg-slate-800 text-white lg:flex">
        <div className="border-b border-slate-700 p-6">
          <h1 className="text-2xl font-bold text-white">MADDOX</h1>
          <p className="mt-1 text-sm text-slate-300">
            Sistema de gestión óptica
          </p>
        </div>

        {renderNavigation()}
        {renderSidebarFooter()}
      </aside>

      {/* Menú lateral desplegable para móviles */}
      {menuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Cerrar menú"
            className="absolute inset-0 bg-black/50"
            onClick={() => setMenuOpen(false)}
          />

          <aside className="relative flex h-full w-72 max-w-[85%] flex-col bg-slate-800 text-white shadow-xl">
            <div className="flex items-center justify-between border-b border-slate-700 p-6">
              <div>
                <h1 className="text-2xl font-bold text-white">MADDOX</h1>
                <p className="mt-1 text-sm text-slate-300">
                  Sistema de gestión óptica
                </p>
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                aria-label="Cerrar menú"
                className="rounded-lg px-3 py-2 text-xl text-white transition-colors hover:bg-slate-700"
              >
                ×
              </button>
            </div>

            {renderNavigation()}
            {renderSidebarFooter()}
          </aside>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Encabezado para móviles */}
        <header className="sticky top-0 z-30 flex items-center justify-between border-b border-slate-700 bg-slate-800 px-4 py-3 lg:hidden">
          <h1 className="absolute left-1/2 -translate-x-1/2 text-xl font-bold text-white">
            {/* MADDOX */}
          </h1>

          <div className="ml-auto">
            <button
              type="button"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menú"
              aria-expanded={menuOpen}
              className="rounded-lg border border-slate-300 bg-slate-800 px-4 py-2 text-3xl font-bold text-white transition-colors hover:bg-slate-700 active:bg-slate-600"
            >
              ☰
            </button>
          </div>
        </header>

        <main className="min-w-0 flex-1">
          <Outlet />
        </main>

        <footer className="border-t border-gray-200 bg-white px-4 py-4 text-center sm:px-6">
          <p className="text-sm text-gray-500">
            © 2026 Maddox - Sistema de gestión óptica
          </p>
        </footer>
      </div>
    </div>
  );
}