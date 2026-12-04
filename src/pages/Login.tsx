import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../services/supabase";
import { GoogleLoginButton } from "../components";

// Colores del logo:
// arena #E2C4A0 · café #AC7843 · café oscuro #8A5A2B · negro #000000

function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="200 270 420 440" className={className} aria-hidden="true">
      <path d="M343 308C420 266 520 285 572 360C620 430 615 515 564 583C595 505 590 430 540 375C490 318 420 295 343 308Z" />
      <path d="M257 390C222 440 205 505 214 555C232 650 310 695 380 694C415 694 450 685 478 669C400 692 320 665 272 600C228 540 228 460 257 390Z" />
      <ellipse cx="410" cy="489" rx="128" ry="139" />
      <circle cx="457" cy="410" r="44" fill="#fff" />
    </svg>
  );
}

const inputClass =
  "w-full rounded-lg border border-[#D8BC9A] bg-white px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-[#8A5A2B] focus:ring-2 focus:ring-[#AC7843]/30";

export default function Login() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    const { data, error } = await supabase.auth.signInWithPassword({
      email: email.trim(),
      password,
    });

    if (error) {
      setError("Correo o contraseña incorrectos.");
      setLoading(false);
      return;
    }

    const { data: profile, error: profileError } = await supabase
      .from("users")
      .select("active_user")
      .eq("id_user", data.user.id)
      .single();

    if (profileError || !profile?.active_user) {
      await supabase.auth.signOut();
      setError("Tu cuenta está desactivada o no tiene un perfil válido.");
      setLoading(false);
      return;
    }

    navigate("/dashboard", { replace: true });
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#E2C4A0] px-4 py-8">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl bg-[#FBF6F0] shadow-2xl md:grid-cols-2">
        {/* Panel de marca */}
        <div className="flex flex-col items-center justify-center bg-[#AC7843] px-8 py-10 md:py-16">
          <LogoMark className="h-28 w-28 md:h-48 md:w-48" />

          <h1 className="mt-6 pl-[0.4em] text-3xl font-bold italic tracking-[0.4em] text-white md:mt-10 md:text-4xl">
            MADDOX
          </h1>

          <p className="mt-2 pl-[0.5em] text-sm font-semibold italic tracking-[0.5em] text-black">
            OPTICA
          </p>
        </div>

        {/* Formulario */}
        <form onSubmit={handleLogin} className="space-y-6 p-8 md:p-12">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Bienvenido</h2>
          </div>

          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-gray-800"
            >
              Correo electrónico
            </label>

            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="correo@ejemplo.com"
              autoComplete="email"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-gray-800"
            >
              Contraseña
            </label>

            <div className="relative">
              <input
                id="password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Ingresa tu contraseña"
                autoComplete="current-password"
                required
                className={`${inputClass} pr-12`}
              />

              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={
                  showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
                title={
                  showPassword ? "Ocultar contraseña" : "Mostrar contraseña"
                }
                className="absolute inset-y-0 right-0 flex items-center px-4 text-gray-500 transition hover:text-[#8A5A2B]"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={1.8}
                >
                  {showPassword ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M3 3l18 18M10.58 10.59a2 2 0 002.83 2.83M9.88 5.09A10.94 10.94 0 0112 4.88c5 0 8.27 4.14 9.5 7.12a11.8 11.8 0 01-3.05 4.18M6.61 6.61A12.2 12.2 0 002.5 12c1.23 2.98 4.5 7.12 9.5 7.12 1.35 0 2.58-.35 3.66-.92"
                    />
                  ) : (
                    <>
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7z"
                      />
                      <circle cx="12" cy="12" r="3" />
                    </>
                  )}
                </svg>
              </button>
            </div>
          </div>

          {error && (
            <p
              role="alert"
              className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
            >
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-lg bg-black py-3 font-semibold text-white transition hover:bg-[#8A5A2B] disabled:opacity-50"
          >
            {loading ? "Ingresando..." : "Iniciar sesión"}
          </button>

          <div className="flex items-center gap-3">
            <div className="h-px flex-1 bg-[#D8BC9A]" />
            <span className="text-xs text-gray-500">O CONTINUAR CON</span>
            <div className="h-px flex-1 bg-[#D8BC9A]" />
          </div>

          <GoogleLoginButton
            loading={loading}
            onLoadingChange={setLoading}
            onError={setError}
          />
        </form>
      </div>
    </div>
  );
}
