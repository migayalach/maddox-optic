import type { Order, Patient } from "../../types";
import OrderDelete from "./OrderDelete";

interface OrderState {
  id_state: number;
  name_state: string;
}

interface OrderTableProps {
  orders: Order[];
  patients: Patient[];
  states: OrderState[];
  onEdit: (order: Order) => void;
  onDelete: (id: number) => Promise<void>;
}

export default function OrderTable({
  orders,
  patients,
  states,
  onEdit,
  onDelete,
}: OrderTableProps) {
  const getPatientName = (idPatient: number) => {
    const patient = patients.find((item) => item.id_patient === idPatient);

    return patient
      ? `${patient.name_patient} ${patient.last_name_patient}`
      : "Paciente no encontrado";
  };

  const getStateName = (idState: number) => {
    const state = states.find((item) => item.id_state === idState);

    return state?.name_state ?? "Estado no encontrado";
  };

  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b bg-gray-100">
            <th className="p-3">N.º</th>
            <th className="p-3">Paciente</th>
            <th className="p-3">Fecha</th>
            <th className="p-3">Estado</th>
            <th className="p-3">Total</th>
            <th className="p-3">Anticipo</th>
            <th className="p-3">Saldo</th>
            <th className="p-3">Entrega</th>
            <th className="p-3">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan={9} className="p-4 text-center">
                No hay pedidos registrados.
              </td>
            </tr>
          ) : (
            orders.map((order) => (
              <tr key={order.id_order} className="border-b">
                <td className="p-3 font-medium">
                  MDO-{String(order.id_order).padStart(3, "0")}
                </td>
                <td className="p-3">{getPatientName(order.id_patient)}</td>
                <td className="p-3">{order.date_order}</td>
                <td className="p-3">{getStateName(order.id_state)}</td>
                <td className="p-3">Bs {Number(order.total).toFixed(2)}</td>
                <td className="p-3">Bs {Number(order.account).toFixed(2)}</td>
                <td className="p-3">Bs {Number(order.balance).toFixed(2)}</td>
                <td className="p-3">{order.delivery_date ?? "-"}</td>
                <td className="p-3">
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => onEdit(order)}
                      className="text-blue-600"
                    >
                      Editar
                    </button>

                    <OrderDelete orderId={order.id_order} onDelete={onDelete} />
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
