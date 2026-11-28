
export interface History {
  id_history: number;
  id_patient: number;
  fecha_register: string;
  esfera_od: number | null;
  cilindro_od: number | null;
  eje_od: number | null;
  esfera_oi: number | null;
  cilindro_oi: number | null;
  eje_oi: number | null;
  adicion: number | null;
  observaciones: string | null;
}
