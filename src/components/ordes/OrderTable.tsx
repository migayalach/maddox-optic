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
  const getPatient = (idPatient: number) => {
    return patients.find((item) => item.id_patient === idPatient);
  };

  const getPatientName = (idPatient: number) => {
    const patient = getPatient(idPatient);

    return patient
      ? `${patient.name_patient} ${patient.last_name_patient}`
      : "Paciente no encontrado";
  };

  const getPatientCarnet = (idPatient: number) => {
    const patient = getPatient(idPatient);
    return patient?.carnet_patient ?? "-";
  };

  const getStateName = (idState: number) => {
    const state = states.find((item) => item.id_state === idState);
    return state?.name_state ?? "Estado no encontrado";
  };

  const editButton =
    "rounded-lg bg-blue-600 px-3 py-2 text-xs font-medium text-white transition-colors hover:bg-blue-700";

  return (
    <>
      {/* Vista móvil */}
      <div className="space-y-3 md:hidden">
        {orders.length === 0 ? (
          <div className="card p-5 text-center text-slate-500">
            No hay pedidos registrados.
          </div>
        ) : (
          orders.map((order) => (
            <article key={order.id_order} className="card space-y-3 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-semibold text-slate-800">
                  MDO-{String(order.id_order).padStart(3, "0")}
                </p>
                <span className="text-xs text-slate-500">
                  {order.date_order}
                </span>
              </div>

              <div>
                <p className="font-medium text-slate-700">
                  {getPatientName(order.id_patient)}
                </p>
                <p className="text-xs text-slate-500">
                  Carnet: {getPatientCarnet(order.id_patient)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 text-sm">
                <div>
                  <p className="text-slate-500">Estado</p>
                  <p className="font-medium text-slate-700">
                    {getStateName(order.id_state)}
                  </p>
                </div>

                <div>
                  <p className="text-slate-500">Entrega</p>
                  <p className="font-medium text-slate-700">
                    {order.delivery_date ?? "-"}
                  </p>
                </div>

                <div>
                  <p className="text-slate-500">Total</p>
                  <p className="font-medium text-slate-700">
                    Bs {Number(order.total).toFixed(2)}
                  </p>
                </div>

                <div>
                  <p className="text-slate-500">Anticipo</p>
                  <p className="font-medium text-slate-700">
                    Bs {Number(order.account).toFixed(2)}
                  </p>
                </div>

                <div className="col-span-2">
                  <p className="text-slate-500">Saldo pendiente</p>
                  <p className="font-semibold text-slate-800">
                    Bs {Number(order.balance).toFixed(2)}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-2 border-t border-gray-100 pt-3">
                <button
                  type="button"
                  onClick={() => onEdit(order)}
                  className={editButton}
                >
                  Editar
                </button>

                <OrderDelete orderId={order.id_order} onDelete={onDelete} />
              </div>
            </article>
          ))
        )}
      </div>

      {/* Vista escritorio */}
      <div className="table-container mt-6 hidden md:block">
        <table className="table-standard">
          <thead>
            <tr>
              <th>N.º</th>
              <th>Paciente</th>
              <th>Carnet</th>
              <th>Fecha</th>
              <th>Estado</th>
              <th>Total</th>
              <th>Anticipo</th>
              <th>Saldo</th>
              <th>Entrega</th>
              <th>Acciones</th>
            </tr>
          </thead>

          <tbody>
            {orders.length === 0 ? (
              <tr>
                <td colSpan={10} className="p-6 text-center text-slate-500">
                  No hay pedidos registrados.
                </td>
              </tr>
            ) : (
              orders.map((order) => (
                <tr key={order.id_order}>
                  <td className="whitespace-nowrap font-medium">
                    MDO-{String(order.id_order).padStart(3, "0")}
                  </td>

                  <td>{getPatientName(order.id_patient)}</td>

                  <td className="whitespace-nowrap">
                    {getPatientCarnet(order.id_patient)}
                  </td>

                  <td className="whitespace-nowrap">{order.date_order}</td>

                  <td>{getStateName(order.id_state)}</td>

                  <td className="whitespace-nowrap">
                    Bs {Number(order.total).toFixed(2)}
                  </td>

                  <td className="whitespace-nowrap">
                    Bs {Number(order.account).toFixed(2)}
                  </td>

                  <td className="whitespace-nowrap">
                    Bs {Number(order.balance).toFixed(2)}
                  </td>

                  <td className="whitespace-nowrap">
                    {order.delivery_date ?? "-"}
                  </td>

                  <td>
                    <div className="flex min-w-[150px] flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => onEdit(order)}
                        className={editButton}
                      >
                        Editar
                      </button>

                      <OrderDelete
                        orderId={order.id_order}
                        onDelete={onDelete}
                      />
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </>
  );
}
