import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { supabase } from "../services/supabase";

export default function ProtectedRoute() {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    let mounted = true;

    const checkSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();

      if (!session) {
        if (mounted) {
          setAuthorized(false);
          setLoading(false);
        }
        return;
      }

      const { data: profile, error } = await supabase
        .from("users")
        .select("active_user")
        .eq("id_user", session.user.id)
        .single();

      if (mounted) {
        setAuthorized(!error && profile?.active_user === true);
        setLoading(false);
      }

      if (error || !profile?.active_user) {
        await supabase.auth.signOut();
      }
    };

    checkSession();

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((event) => {
      if (event === "SIGNED_OUT") {
        setAuthorized(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-gray-500">Verificando sesión...</p>
      </div>
    );
  }

  return authorized ? <Outlet /> : <Navigate to="/" replace />;
}
