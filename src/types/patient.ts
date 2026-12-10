export interface Patient {
  id_patient: number;
  name_patient: string;
  last_name_patient: string;
  carnet_patient: string | null;
  phone_patient: string | null;
  age_patient: number | null;
  created_at: string;
}
