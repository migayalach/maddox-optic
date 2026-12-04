import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response("ok", { headers: corsHeaders });
  }

  const json = (data: unknown, status = 200) =>
    new Response(JSON.stringify(data), {
      status,
      headers: {
        ...corsHeaders,
        "Content-Type": "application/json",
      },
    });

  try {
    const authorization = req.headers.get("Authorization");

    if (!authorization) {
      return json({ error: "No autorizado" }, 401);
    }

    const url = Deno.env.get("SUPABASE_URL")!;
    const anonKey = Deno.env.get("SUPABASE_ANON_KEY")!;
    const serviceKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!;

    const authClient = createClient(url, anonKey, {
      global: {
        headers: { Authorization: authorization },
      },
    });

    const {
      data: { user },
      error: authError,
    } = await authClient.auth.getUser();

    if (authError || !user) {
      return json({ error: "Sesión inválida" }, 401);
    }

    const admin = createClient(url, serviceKey);
    const body = await req.json();

    if (body.action === "create") {
      const name_user = body.name_user?.trim();
      const email_user = body.email_user?.trim().toLowerCase();
      const phone_user = body.phone_user?.trim();

      if (!name_user || !email_user || !phone_user) {
        return json({ error: "Todos los campos son obligatorios" }, 400);
      }

      const { data, error } = await admin.auth.admin.inviteUserByEmail(
        email_user,
        {
          data: { name_user, phone_user },
          redirectTo: "https://maddox-optic.vercel.app/set-password",
        },
      );
      if (error) {
        return json({ error: error.message }, 400);
      }

      const { error: profileError } = await admin.from("users").upsert({
        id_user: data.user.id,
        name_user,
        email_user,
        phone_user,
        active_user: true,
        must_change_password: true,
      });

      if (profileError) {
        await admin.auth.admin.deleteUser(data.user.id);
        return json({ error: profileError.message }, 400);
      }

      return json({
        message: "Invitación enviada correctamente",
      });
    }

    if (body.action === "status") {
      const { id_user, active_user } = body;

      if (!id_user || typeof active_user !== "boolean") {
        return json({ error: "Datos inválidos" }, 400);
      }

      if (id_user === user.id) {
        return json(
          {
            error: "No puedes desactivar tu propia cuenta",
          },
          400,
        );
      }

      const { data: target, error: targetError } = await admin
        .from("users")
        .select("id_user")
        .eq("id_user", id_user)
        .single();

      if (targetError || !target) {
        return json({ error: "Usuario no encontrado" }, 404);
      }

      const { error: authUpdateError } = await admin.auth.admin.updateUserById(
        id_user,
        {
          ban_duration: active_user ? "none" : "876000h",
        },
      );

      if (authUpdateError) {
        return json({ error: authUpdateError.message }, 400);
      }

      const { error: updateError } = await admin
        .from("users")
        .update({ active_user })
        .eq("id_user", id_user);

      if (updateError) {
        return json({ error: updateError.message }, 400);
      }

      return json({
        message: "Estado actualizado correctamente",
      });
    }

    return json({ error: "Acción no válida" }, 400);
  } catch (error) {
    return json(
      {
        error: error instanceof Error ? error.message : "Error interno",
      },
      500,
    );
  }
});
