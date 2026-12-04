import { supabase } from "./supabase";
import type { User } from "../types/user";

const invokeManageUsers = async (body: Record<string, unknown>) => {
  const {
    data: { session },
    error: sessionError,
  } = await supabase.auth.getSession();

  if (sessionError) throw sessionError;

  if (!session) {
    throw new Error("No hay una sesión activa. Inicia sesión nuevamente.");
  }

  const { data, error } = await supabase.functions.invoke("manage-users", {
    body,
    headers: {
      Authorization: `Bearer ${session.access_token}`,
    },
  });

  if (error) {
    const context = (error as { context?: Response }).context;

    if (context instanceof Response) {
      const response = await context
        .clone()
        .json()
        .catch(() => null);
      throw new Error(response?.error || error.message);
    }

    throw error;
  }

  if (data?.error) throw new Error(data.error);

  return data;
};

export const getUsers = async (): Promise<User[]> => {
  const { data, error } = await supabase
    .from("users")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  return data as User[];
};

export const createUser = async (data: {
  name_user: string;
  email_user: string;
  phone_user: string;
}) => {
  return invokeManageUsers({
    action: "create",
    ...data,
  });
};

export const updateUserStatus = async (
  id_user: string,
  active_user: boolean,
) => {
  return invokeManageUsers({
    action: "status",
    id_user,
    active_user,
  });
};
