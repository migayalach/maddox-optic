import { NavLink, Outlet } from "react-router-dom";

const navigation = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "Pacientes", path: "/patients" },
  { name: "Historial", path: "/history" },
  { name: "Pedidos", path: "/orders" },
  { name: "Personal", path: "/users" },
];

export default function MainLayout() {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Navbar lateral */}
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
          <p className="text-sm text-slate-400">Madox Óptica</p>
        </div>
      </aside>

      {/* Contenido principal */}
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
