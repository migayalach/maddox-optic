import { useEffect, useState } from "react";
import {
  getOrders,
  postOrder,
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
      setError("Error al cargar los pedidos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (
    order: Omit<Order, "id_order" | "balance">
  ) => {
    try {
      await postOrder(order);
      setShowForm(false);
      await loadData();
    } catch (error) {
      console.error("Error al registrar pedido:", error);
      setError("Error al registrar pedido");
    }
  };

  const handleUpdate = async (
    order: Omit<Order, "id_order" | "balance">
  ) => {
    if (!selectedOrder) return;

    try {
      await updateOrder(selectedOrder.id_order, order);
      setSelectedOrder(null);
      setShowForm(false);
      await loadData();
    } catch (error) {
      console.error("Error al actualizar pedido:", error);
      setError("Error al actualizar pedido");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      setError("");
      await deleteOrder(id);
      await loadData();
    } catch (error) {
      console.error("Error al eliminar pedido:", error);
      setError("Error al eliminar pedido");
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
    <main className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Pedidos</h1>

      {error && (
        <p className="mb-4 text-red-600">{error}</p>
      )}

      {!showForm && (
        <button
          type="button"
          onClick={() => {
            setSelectedOrder(null);
            setError("");
            setShowForm(true);
          }}
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          Nuevo pedido
        </button>
      )}

      {showForm && (
        <OrderForm
          patients={patients}
          states={states}
          order={selectedOrder}
          onSubmit={selectedOrder ? handleUpdate : handleCreate}
          onCancel={handleCancel}
        />
      )}

      {loading ? (
        <p className="mt-6">Cargando pedidos...</p>
      ) : (
        !showForm && (
          <OrderTable
            orders={orders}
            patients={patients}
            states={states}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )
      )}
    </main>
  );
}