import { useEffect, useState } from "react";
import type { History, Patient } from "../../types";

interface HistoryFormProps {
  patients: Patient[];
  history?: History | null;
  onSubmit: (history: Omit<History, "id_history">) => Promise<void>;
  onCancel: () => void;
}

export default function HistoryForm({
  patients,
  history,
  onSubmit,
  onCancel,
}: HistoryFormProps) {
  const [formData, setFormData] = useState({
    id_patient: "",
    fecha_register: new Date().toISOString().split("T")[0],
    esfera_od: "",
    cilindro_od: "",
    eje_od: "",
    esfera_oi: "",
    cilindro_oi: "",
    eje_oi: "",
    adicion: "",
    observaciones: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (history) {
      setFormData({
        id_patient: String(history.id_patient),
        fecha_register: history.fecha_register,
        esfera_od: history.esfera_od?.toString() ?? "",
        cilindro_od: history.cilindro_od?.toString() ?? "",
        eje_od: history.eje_od?.toString() ?? "",
        esfera_oi: history.esfera_oi?.toString() ?? "",
        cilindro_oi: history.cilindro_oi?.toString() ?? "",
        eje_oi: history.eje_oi?.toString() ?? "",
        adicion: history.adicion?.toString() ?? "",
        observaciones: history.observaciones ?? "",
      });
    }
  }, [history]);

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);

      await onSubmit({
        id_patient: Number(formData.id_patient),
        fecha_register: formData.fecha_register,
        esfera_od:
          formData.esfera_od === "" ? null : Number(formData.esfera_od),
        cilindro_od:
          formData.cilindro_od === "" ? null : Number(formData.cilindro_od),
        eje_od: formData.eje_od === "" ? null : Number(formData.eje_od),
        esfera_oi:
          formData.esfera_oi === "" ? null : Number(formData.esfera_oi),
        cilindro_oi:
          formData.cilindro_oi === "" ? null : Number(formData.cilindro_oi),
        eje_oi: formData.eje_oi === "" ? null : Number(formData.eje_oi),
        adicion: formData.adicion === "" ? null : Number(formData.adicion),
        observaciones: formData.observaciones || null,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-4">
      <h2 className="text-xl font-bold">
        {history ? "Editar historial" : "Nuevo historial"}
      </h2>

      <div>
        <label className="mb-1 block">Paciente</label>
        <select
          name="id_patient"
          value={formData.id_patient}
          onChange={handleChange}
          required
          disabled={!!history}
          className="w-full rounded border p-2"
        >
          <option value="">Seleccionar paciente</option>
          {patients.map((patient) => (
            <option key={patient.id_patient} value={patient.id_patient}>
              {patient.name_patient} {patient.last_name_patient}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="mb-1 block">Fecha de registro</label>
        <input
          type="date"
          name="fecha_register"
          value={formData.fecha_register}
          onChange={handleChange}
          required
          className="w-full rounded border p-2"
        />
      </div>

      <h3 className="font-semibold">Ojo derecho (OD)</h3>

      <div className="grid grid-cols-3 gap-3">
        <input
          type="number"
          step="0.25"
          name="esfera_od"
          placeholder="Esfera"
          value={formData.esfera_od}
          onChange={handleChange}
          className="rounded border p-2"
        />
        <input
          type="number"
          step="0.25"
          name="cilindro_od"
          placeholder="Cilindro"
          value={formData.cilindro_od}
          onChange={handleChange}
          className="rounded border p-2"
        />
        <input
          type="number"
          min="0"
          max="180"
          step="1"
          name="eje_od"
          placeholder="Eje"
          value={formData.eje_od}
          onChange={handleChange}
          className="rounded border p-2"
        />
      </div>

      <h3 className="font-semibold">Ojo izquierdo (OI)</h3>

      <div className="grid grid-cols-3 gap-3">
        <input
          type="number"
          step="0.25"
          name="esfera_oi"
          placeholder="Esfera"
          value={formData.esfera_oi}
          onChange={handleChange}
          className="rounded border p-2"
        />
        <input
          type="number"
          step="0.25"
          name="cilindro_oi"
          placeholder="Cilindro"
          value={formData.cilindro_oi}
          onChange={handleChange}
          className="rounded border p-2"
        />
        <input
          type="number"
          min="0"
          max="180"
          step="1"
          name="eje_oi"
          placeholder="Eje"
          value={formData.eje_oi}
          onChange={handleChange}
          className="rounded border p-2"
        />
      </div>

      <div>
        <label className="mb-1 block">Adición</label>
        <input
          type="number"
          step="0.25"
          name="adicion"
          placeholder="Adición"
          value={formData.adicion}
          onChange={handleChange}
          className="w-full rounded border p-2"
        />
      </div>

      <div>
        <label className="mb-1 block">Observaciones</label>
        <textarea
          name="observaciones"
          value={formData.observaciones}
          onChange={handleChange}
          className="w-full rounded border p-2"
          rows={3}
        />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          disabled={loading}
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          {loading ? "Guardando..." : "Guardar"}
        </button>

        <button
          type="button"
          onClick={onCancel}
          className="rounded border px-4 py-2"
        >
          Cancelar
        </button>
      </div>
    </form>
  );
}
