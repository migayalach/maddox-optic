export interface Order {
  id_order: number;
  id_patient: number;
  id_history: number | null;
  id_state: number;
  date_order: string;
  total: number;
  account: number;
  balance: number;
  delivery_date: string | null;
}