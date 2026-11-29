
import { useEffect, useState } from "react";
import { getPatients } from "../services/patientService";
import { getOrders } from "../services/orderService";
import { getStates } from "../services/stateService";
import type { Patient, Order, State } from "../types";

export default function Dashboard() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [states, setStates] = useState<State[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      try {
        const [patientData, orderData, stateData] = await Promise.all([
          getPatients(),
          getOrders(),
          getStates(),
        ]);

        setPatients(patientData);
        setOrders(orderData);
        setStates(stateData);
      } catch (err) {
        console.error("Error cargando Dashboard:", err);
        setError("No se pudieron cargar los datos.");
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const pendingState = states.find(
    (state) => state.name_state.trim().toLowerCase() === "en proceso"
  );

  const deliveredState = states.find(
    (state) => state.name_state.trim().toLowerCase() === "entregado"
  );

  const pendingOrders = pendingState
    ? orders.filter((order) => order.id_state === pendingState.id_state).length
    : 0;

  const deliveredOrders = deliveredState
    ? orders.filter((order) => order.id_state === deliveredState.id_state).length
    : 0;

  const cards = [
    {
      title: "Pacientes registrados",
      value: patients.length,
      icon: "♙",
    },
    {
      title: "Total de pedidos",
      value: orders.length,
      icon: "▤",
    },
    {
      title: "Pedidos pendientes",
      value: pendingOrders,
      icon: "◷",
    },
    {
      title: "Pedidos entregados",
      value: deliveredOrders,
      icon: "✓",
    },
  ];

  const getPatientName = (patientId: number) => {
    const patient = patients.find(
      (item) => item.id_patient === patientId
    );

    return patient
      ? `${patient.name_patient} ${patient.last_name_patient}`
      : "Paciente no encontrado";
  };

  const getState = (stateId: number) => {
    return states.find((state) => state.id_state === stateId)?.name_state
      ?? "Sin estado";
  };

  const getStateStyle = (stateName: string) => {
    switch (stateName.trim().toLowerCase()) {
      case "entregado":
        return "bg-green-100 text-green-700";

      case "en proceso":
        return "bg-blue-100 text-blue-700";

      case "pendiente":
        return "bg-yellow-100 text-yellow-700";

      case "cancelado":
        return "bg-red-100 text-red-700";

      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const formatOrderCode = (id: number) => {
    return `MDO-${String(id).padStart(3, "0")}`;
  };

  return (
    <div className="space-y-8 p-4 md:p-8">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Dashboard</h1>
        <p className="mt-1 text-sm text-slate-500">
          Resumen general de Madox Óptica
        </p>
      </div>

      {error && (
        <p className="rounded-lg bg-red-50 p-4 text-sm text-red-600">
          {error}
        </p>
      )}

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map((card) => (
          <div
            key={card.title}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm"
          >
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-gray-500">
                {card.title}
              </p>
              <span className="text-2xl text-blue-600">{card.icon}</span>
            </div>

            <p className="mt-4 text-3xl font-bold text-slate-800">
              {loading ? "..." : card.value}
            </p>
          </div>
        ))}
      </div>

      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <div className="border-b border-gray-200 p-5">
          <h2 className="font-semibold text-slate-800">
            Pedidos recientes
          </h2>
          <p className="mt-1 text-sm text-gray-500">
            Últimos cinco pedidos registrados
          </p>
        </div>

        {loading ? (
          <p className="p-6 text-sm text-gray-500">
            Cargando pedidos...
          </p>
        ) : orders.length === 0 ? (
          <p className="p-6 text-sm text-gray-500">
            Todavía no hay pedidos registrados.
          </p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-gray-50 text-gray-500">
                <tr>
                  <th className="whitespace-nowrap px-5 py-3">
                    Pedido
                  </th>
                  <th className="whitespace-nowrap px-5 py-3">
                    Fecha
                  </th>
                  <th className="whitespace-nowrap px-5 py-3">
                    Cliente
                  </th>
                  <th className="whitespace-nowrap px-5 py-3">
                    Estado
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100">
                {orders.slice(0, 5).map((order: Order) => {
                  const stateName = getState(order.id_state);

                  return (
                    <tr
                      key={order.id_order}
                      className="transition-colors hover:bg-gray-50"
                    >
                      <td className="whitespace-nowrap px-5 py-4 font-semibold text-blue-700">
                        {formatOrderCode(order.id_order)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4 text-gray-500">
                        {order.date_order
                          ? new Date(
                              `${order.date_order}T12:00:00`
                            ).toLocaleDateString("es-BO")
                          : "—"}
                      </td>

                      <td className="px-5 py-4 font-medium text-slate-700">
                        {getPatientName(order.id_patient)}
                      </td>

                      <td className="whitespace-nowrap px-5 py-4">
                        <span
                          className={`inline-flex rounded-full px-3 py-1 text-xs font-medium ${getStateStyle(stateName)}`}
                        >
                          {stateName}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
