export interface User {
  id_user: string;
  name_user: string;
  email_user: string;
  phone_user: string | null;
  active_user: boolean;
  must_change_password: boolean;
  created_at: string;
}