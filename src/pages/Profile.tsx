import { useEffect, useState } from "react";
import { supabase } from "../services/supabase";

interface ProfileData {
  id_user: string;
  name_user: string;
  email_user: string;
  phone_user: string | null;
}

export default function Profile() {
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    const loadProfile = async () => {
      try {
        const {
          data: { user },
          error: authError,
        } = await supabase.auth.getUser();

        if (authError) throw authError;
        if (!user) throw new Error("No hay una sesión activa.");

        const { data, error: profileError } = await supabase
          .from("users")
          .select("id_user, name_user, email_user, phone_user")
          .eq("id_user", user.id)
          .single();

        if (profileError) throw profileError;

        if (active) {
          setProfile(data);
          setName(data.name_user);
          setPhone(data.phone_user ?? "");
        }
      } catch (err) {
        if (active) {
          setError(
            err instanceof Error ? err.message : "No se pudo cargar el perfil.",
          );
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    loadProfile();

    return () => {
      active = false;
    };
  }, []);

  const handleSaveProfile = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (!name.trim()) {
      setError("El nombre es obligatorio.");
      return;
    }

    if (!profile) return;

    setSaving(true);

    try {
      const { data, error: updateError } = await supabase
        .from("users")
        .update({
          name_user: name.trim(),
          phone_user: phone.trim() || null,
        })
        .eq("id_user", profile.id_user)
        .select("id_user, name_user, email_user, phone_user")
        .single();

      if (updateError) throw updateError;

      setProfile(data);
      setName(data.name_user);
      setPhone(data.phone_user ?? "");

      window.dispatchEvent(
        new CustomEvent("profile-updated", {
          detail: data.name_user,
        }),
      );

      setMessage("Tus datos se actualizaron correctamente.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudieron actualizar tus datos.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleChangePassword = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setMessage("");

    if (password.length < 8) {
      setError("La contraseña debe tener al menos 8 caracteres.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Las contraseñas no coinciden.");
      return;
    }

    setChangingPassword(true);

    try {
      const { error: passwordError } = await supabase.auth.updateUser({
        password,
      });

      if (passwordError) throw passwordError;

      setPassword("");
      setConfirmPassword("");
      setMessage("Tu contraseña se actualizó correctamente.");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No se pudo actualizar la contraseña.",
      );
    } finally {
      setChangingPassword(false);
    }
  };

  if (loading) {
    return (
      <div className="page-container text-center text-slate-500">
        Cargando perfil...
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="page-container">
        <p className="message-error">
          {error || "No se pudo cargar el perfil."}
        </p>
      </div>
    );
  }

  return (
    <div className="page-container mx-auto max-w-4xl">
      <div>
        <h1>Mi perfil</h1>
        <p className="page-description">
          Consulta y administra tus datos personales.
        </p>
      </div>

      {message && <div className="message-success">{message}</div>}

      {error && <div className="message-error">{error}</div>}

      <section className="card p-6">
        <h2 className="mb-6">Información personal</h2>

        <form onSubmit={handleSaveProfile} className="space-y-5">
          <div>
            <label className="form-label">Nombre completo</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="form-input"
            />
          </div>

          <div>
            <label className="form-label">Correo electrónico</label>
            <input
              type="email"
              value={profile.email_user}
              disabled
              className="form-input cursor-not-allowed bg-gray-100 text-gray-500"
            />
            <p className="mt-1 text-xs text-slate-400">
              El correo electrónico no se puede modificar desde esta sección.
            </p>
          </div>

          <div>
            <label className="form-label">Teléfono</label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={saving}
              className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
            >
              {saving ? "Guardando..." : "Guardar cambios"}
            </button>
          </div>
        </form>
      </section>

      <section className="card p-6">
        <h2 className="mb-2">Cambiar contraseña</h2>
        <p className="page-description mb-6">
          Utiliza una contraseña segura de al menos 8 caracteres.
        </p>

        <form onSubmit={handleChangePassword} className="space-y-5">
          <div>
            <label className="form-label">Nueva contraseña</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              minLength={8}
              required
              autoComplete="new-password"
              className="form-input"
            />
          </div>

          <div>
            <label className="form-label">Confirmar contraseña</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              minLength={8}
              required
              autoComplete="new-password"
              className="form-input"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={changingPassword}
              className="btn-primary disabled:cursor-not-allowed disabled:opacity-50"
            >
              {changingPassword ? "Actualizando..." : "Actualizar contraseña"}
            </button>
          </div>
        </form>
      </section>
    </div>
  );
}
