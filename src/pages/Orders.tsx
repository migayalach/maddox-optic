import { useEffect, useState } from "react";
import {
  getOrders,
  updateOrder,
  deleteOrder,
  getPatients,
  getStates,
} from "../services";
import type { Order, Patient, State } from "../types";
import { OrderForm, OrderTable } from "../components";

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [states, setStates] = useState<State[]>([]);
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [orderData, patientData, stateData] = await Promise.all([
        getOrders(),
        getPatients(),
        getStates(),
      ]);

      setOrders(orderData);
      setPatients(patientData);
      setStates(stateData);
    } catch (error) {
      console.error("Error al cargar pedidos:", error);
      setError("No se pudieron cargar los pedidos.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;

    const fetchData = async () => {
      try {
        const [orderData, patientData, stateData] = await Promise.all([
          getOrders(),
          getPatients(),
          getStates(),
        ]);

        if (active) {
          setOrders(orderData);
          setPatients(patientData);
          setStates(stateData);
          setError("");
        }
      } catch (error) {
        if (active) {
          console.error("Error al cargar pedidos:", error);
          setError("No se pudieron cargar los pedidos.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchData();

    return () => {
      active = false;
    };
  }, []);

  const handleUpdate = async (order: Omit<Order, "id_order" | "balance">) => {
    if (!selectedOrder) return;

    try {
      setError("");

      await updateOrder(selectedOrder.id_order, order);

      setSelectedOrder(null);
      setShowForm(false);
      await loadData();
    } catch (error) {
      console.error("Error al actualizar pedido:", error);
      setError("No se pudo actualizar el pedido.");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      setError("");
      await deleteOrder(id);
      await loadData();
    } catch (error) {
      console.error("Error al eliminar pedido:", error);
      setError("No se pudo eliminar el pedido.");
    }
  };

  const handleEdit = (order: Order) => {
    setError("");
    setSelectedOrder(order);
    setShowForm(true);
  };

  const handleCancel = () => {
    setSelectedOrder(null);
    setShowForm(false);
    setError("");
  };

  return (
    <main className="page-container">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1>Pedidos</h1>
          <p className="page-description">
            Consulta y administra los pedidos de los pacientes.
          </p>
        </div>
      </div>

      {error && <p className="message-error">{error}</p>}

      {loading ? (
        <div className="card p-6 text-center text-slate-500">
          Cargando pedidos...
        </div>
      ) : showForm && selectedOrder ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4"
          onClick={handleCancel}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-form-title"
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl border border-gray-200 bg-white p-4 shadow-xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h2 id="order-form-title">Editar pedido</h2>
                <p className="page-description">
                  Modifica la información del pedido.
                </p>
              </div>

              <button
                type="button"
                onClick={handleCancel}
                className="rounded-lg px-3 py-2 text-2xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
                aria-label="Cerrar formulario"
              >
                ×
              </button>
            </div>

            <OrderForm
              patients={patients}
              states={states}
              order={selectedOrder}
              onSubmit={handleUpdate}
              onCancel={handleCancel}
            />
          </section>
        </div>
      ) : (
        <section className="min-w-0">
          <OrderTable
            orders={orders}
            patients={patients}
            states={states}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        </section>
      )}
    </main>
  );
}
