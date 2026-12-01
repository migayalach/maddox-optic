import { useEffect, useState } from "react";
import type { Order, Patient } from "../../types";

interface OrderState {
  id_state: number;
  name_state: string;
}

interface OrderFormProps {
  patients: Patient[];
  states: OrderState[];
  order?: Order | null;
  defaultPatientId?: number;
  defaultHistoryId?: number;
  onSubmit: (order: Omit<Order, "id_order" | "balance">) => Promise<void>;
  onCancel: () => void;
}

export default function OrderForm({
  patients,
  states,
  order,
  defaultPatientId,
  defaultHistoryId,
  onSubmit,
  onCancel,
}: OrderFormProps) {
  const fromPatient = defaultPatientId !== undefined && !order;

  const [formData, setFormData] = useState({
    id_patient: "",
    id_state: "",
    date_order: new Date().toISOString().split("T")[0],
    total: "",
    account: "",
    delivery_date: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (order) {
      setFormData({
        id_patient: String(order.id_patient),
        id_state: String(order.id_state),
        date_order: order.date_order,
        total: String(order.total),
        account: String(order.account),
        delivery_date: order.delivery_date ?? "",
      });
      return;
    }

    if (fromPatient) {
      const inProgressState = states.find(
        (state) => state.name_state.trim().toLowerCase() === "en proceso",
      );

      setFormData({
        id_patient: String(defaultPatientId),
        id_state: inProgressState ? String(inProgressState.id_state) : "",
        date_order: new Date().toISOString().split("T")[0],
        total: "",
        account: "",
        delivery_date: "",
      });
    }
  }, [order, fromPatient, defaultPatientId, states]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData((previous) => ({
      ...previous,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const total = Number(formData.total);
    const account = Number(formData.account);

    if (account > total) {
      alert("El anticipo no puede ser mayor que el total.");
      return;
    }

    if (fromPatient && !formData.id_state) {
      alert('No se encontró el estado "En proceso".');
      return;
    }

    try {
      setLoading(true);

      await onSubmit({
        id_patient: Number(formData.id_patient),
        id_history: order ? order.id_history : (defaultHistoryId ?? null),
        id_state: Number(formData.id_state),
        date_order: formData.date_order,
        total,
        account,
        delivery_date: formData.delivery_date || null,
      });
    } finally {
      setLoading(false);
    }
  };

  const selectedPatient = patients.find(
    (patient) => patient.id_patient === Number(formData.id_patient),
  );

  const inputClass = "form-input";

  return (
    <form onSubmit={handleSubmit} className="w-full space-y-5">
      {!fromPatient && (
        <>
          <div>
            <label className="form-label">Paciente</label>
            <select
              name="id_patient"
              value={formData.id_patient}
              onChange={handleChange}
              required
              className={inputClass}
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
            <label className="form-label">Estado del pedido</label>
            <select
              name="id_state"
              value={formData.id_state}
              onChange={handleChange}
              required
              className={inputClass}
            >
              <option value="">Seleccionar estado</option>
              {states.map((state) => (
                <option key={state.id_state} value={state.id_state}>
                  {state.name_state}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="form-label">Fecha del pedido</label>
            <input
              type="date"
              name="date_order"
              value={formData.date_order}
              onChange={handleChange}
              required
              className={inputClass}
            />
          </div>
        </>
      )}

      {fromPatient && (
        <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
          <p className="font-medium text-slate-800">
            Paciente:{" "}
            {selectedPatient
              ? `${selectedPatient.name_patient} ${selectedPatient.last_name_patient}`
              : "Cargando paciente..."}
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Estado:{" "}
            {states.find(
              (state) => state.id_state === Number(formData.id_state),
            )?.name_state ?? "Cargando estado..."}
          </p>
          <p className="mt-1 text-sm text-slate-600">
            Fecha del pedido: {formData.date_order}
          </p>
        </div>
      )}

      <div>
        <label className="form-label">Total (Bs)</label>
        <input
          type="number"
          name="total"
          min="0"
          step="0.01"
          value={formData.total}
          onChange={handleChange}
          required
          className={inputClass}
        />
      </div>

      <div>
        <label className="form-label">Anticipo (Bs)</label>
        <input
          type="number"
          name="account"
          min="0"
          step="0.01"
          value={formData.account}
          onChange={handleChange}
          required
          className={inputClass}
        />
      </div>

      <div>
        <label className="form-label">Fecha de entrega</label>
        <input
          type="date"
          name="delivery_date"
          value={formData.delivery_date}
          onChange={handleChange}
          className={inputClass}
        />
      </div>

      <div className="rounded-lg border border-gray-200 bg-gray-50 p-4">
        <p className="text-sm text-slate-600">Saldo pendiente</p>
        <p className="mt-1 text-xl font-semibold text-slate-800">
          Bs{" "}
          {(
            Number(formData.total || 0) - Number(formData.account || 0)
          ).toFixed(2)}
        </p>
      </div>

      <div className="flex flex-col-reverse gap-3 border-t border-gray-200 pt-4 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="btn-secondary"
        >
          Cancelar
        </button>

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? "Guardando..." : "Guardar pedido"}
        </button>
      </div>
    </form>
  );
}
