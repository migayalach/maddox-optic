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
  onSubmit: (order: Omit<Order, "id_order" | "balance">) => Promise<void>;
  onCancel: () => void;
}

export default function OrderForm({
  patients,
  states,
  order,
  onSubmit,
  onCancel,
}: OrderFormProps) {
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
    }
  }, [order]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const total = Number(formData.total);
    const account = Number(formData.account);

    if (account > total) {
      alert("El anticipo no puede ser mayor que el total.");
      return;
    }

    try {
      setLoading(true);

      await onSubmit({
        id_patient: Number(formData.id_patient),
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

  return (
    <form onSubmit={handleSubmit} className="max-w-2xl space-y-4">
      <h2 className="text-xl font-bold">
        {order ? "Editar pedido" : "Nuevo pedido"}
      </h2>

      <div>
        <label className="mb-1 block">Paciente</label>
        <select
          name="id_patient"
          value={formData.id_patient}
          onChange={handleChange}
          required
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
        <label className="mb-1 block">Estado del pedido</label>
        <select
          name="id_state"
          value={formData.id_state}
          onChange={handleChange}
          required
          className="w-full rounded border p-2"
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
        <label className="mb-1 block">Fecha del pedido</label>
        <input
          type="date"
          name="date_order"
          value={formData.date_order}
          onChange={handleChange}
          required
          className="w-full rounded border p-2"
        />
      </div>

      <div>
        <label className="mb-1 block">Total (Bs)</label>
        <input
          type="number"
          name="total"
          min="0"
          step="0.01"
          value={formData.total}
          onChange={handleChange}
          required
          className="w-full rounded border p-2"
        />
      </div>

      <div>
        <label className="mb-1 block">Anticipo (Bs)</label>
        <input
          type="number"
          name="account"
          min="0"
          step="0.01"
          value={formData.account}
          onChange={handleChange}
          required
          className="w-full rounded border p-2"
        />
      </div>

      <div>
        <label className="mb-1 block">Fecha de entrega</label>
        <input
          type="date"
          name="delivery_date"
          value={formData.delivery_date}
          onChange={handleChange}
          className="w-full rounded border p-2"
        />
      </div>

      <div>
        <p>
          Saldo pendiente: Bs{" "}
          {(
            Number(formData.total || 0) - Number(formData.account || 0)
          ).toFixed(2)}
        </p>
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
