import { useEffect, useState } from "react";
import type { History } from "../../types";

interface HistoryFormProps {
  patientId: number;
  history?: History | null;
  onSubmit: (history: Omit<History, "id_history">) => Promise<void>;
  onCancel: () => void;
}

export default function HistoryForm({
  patientId,
  history,
  onSubmit,
  onCancel,
}: HistoryFormProps) {
  const [formData, setFormData] = useState({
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
        esfera_od: history.esfera_od?.toString() ?? "",
        cilindro_od: history.cilindro_od?.toString() ?? "",
        eje_od: history.eje_od?.toString() ?? "",
        esfera_oi: history.esfera_oi?.toString() ?? "",
        cilindro_oi: history.cilindro_oi?.toString() ?? "",
        eje_oi: history.eje_oi?.toString() ?? "",
        adicion: history.adicion?.toString() ?? "",
        observaciones: history.observaciones ?? "",
      });
    } else {
      setFormData({
        esfera_od: "",
        cilindro_od: "",
        eje_od: "",
        esfera_oi: "",
        cilindro_oi: "",
        eje_oi: "",
        adicion: "",
        observaciones: "",
      });
    }
  }, [history]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);

      await onSubmit({
        id_patient: history ? history.id_patient : patientId,
        fecha_register: history
          ? history.fecha_register
          : new Date().toISOString().split("T")[0],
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
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="rounded-xl border border-slate-200 p-4">
        <h3 className="mb-4 text-base font-semibold text-slate-800">
          Ojo derecho (OD)
        </h3>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="form-label">Esfera</label>
            <input
              type="number"
              step="0.25"
              name="esfera_od"
              placeholder="Esfera"
              value={formData.esfera_od}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div>
            <label className="form-label">Cilindro</label>
            <input
              type="number"
              step="0.25"
              name="cilindro_od"
              placeholder="Cilindro"
              value={formData.cilindro_od}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div>
            <label className="form-label">Eje</label>
            <input
              type="number"
              min="0"
              max="180"
              step="1"
              name="eje_od"
              placeholder="Eje"
              value={formData.eje_od}
              onChange={handleChange}
              className="form-input"
            />
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 p-4">
        <h3 className="mb-4 text-base font-semibold text-slate-800">
          Ojo izquierdo (OI)
        </h3>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div>
            <label className="form-label">Esfera</label>
            <input
              type="number"
              step="0.25"
              name="esfera_oi"
              placeholder="Esfera"
              value={formData.esfera_oi}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div>
            <label className="form-label">Cilindro</label>
            <input
              type="number"
              step="0.25"
              name="cilindro_oi"
              placeholder="Cilindro"
              value={formData.cilindro_oi}
              onChange={handleChange}
              className="form-input"
            />
          </div>

          <div>
            <label className="form-label">Eje</label>
            <input
              type="number"
              min="0"
              max="180"
              step="1"
              name="eje_oi"
              placeholder="Eje"
              value={formData.eje_oi}
              onChange={handleChange}
              className="form-input"
            />
          </div>
        </div>
      </div>

      <div>
        <label className="form-label">Adición</label>
        <input
          type="number"
          step="0.25"
          name="adicion"
          placeholder="Adición"
          value={formData.adicion}
          onChange={handleChange}
          className="form-input"
        />
      </div>

      <div>
        <label className="form-label">Observaciones</label>
        <textarea
          name="observaciones"
          value={formData.observaciones}
          onChange={handleChange}
          className="form-input resize-y"
          rows={3}
          placeholder="Escribe observaciones..."
        />
      </div>

      <div className="flex flex-col-reverse gap-2 border-t border-gray-200 pt-4 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="btn-secondary w-full sm:w-auto"
        >
          Cancelar
        </button>

        <button
          type="submit"
          disabled={loading}
          className="btn-primary w-full sm:w-auto"
        >
          {loading ? "Guardando..." : history ? "Guardar cambios" : "Guardar medida"}
        </button>
      </div>
    </form>
  );
}