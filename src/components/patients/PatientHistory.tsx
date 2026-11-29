
import { useEffect, useState } from "react";
import type { History, Order, Patient, State } from "../../types";
import {
  getHistoriesByPatient,
  postHistory,
  updateHistory,
} from "../../services/historyService";
import { getStates } from "../../services/stateService";
import { postOrder } from "../../services/orderService";
import HistoryForm from "../history/HistoryForm";
import OrderForm from "../ordes/OrderForm";
import PatientPDF from "./PatientPDF";
import PatientPrint from "./PatientPrint";

interface PatientHistoryProps {
  patient: Patient;
  onBack: () => void;
}

export default function PatientHistory({
  patient,
  onBack,
}: PatientHistoryProps) {
  const [histories, setHistories] = useState<History[]>([]);
  const [states, setStates] = useState<State[]>([]);
  const [selectedHistory, setSelectedHistory] = useState<History | null>(null);
  const [editingHistory, setEditingHistory] = useState<History | null>(null);
  const [orderingHistory, setOrderingHistory] = useState<History | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [showOrderForm, setShowOrderForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadHistory = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getHistoriesByPatient(patient.id_patient);

      setHistories(
        [...data].sort(
          (a, b) =>
            new Date(b.fecha_register).getTime() -
            new Date(a.fecha_register).getTime(),
        ),
      );
    } catch (err) {
      console.error("Error al cargar historial:", err);
      setError("No se pudo cargar el historial del paciente.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadHistory();
  }, [patient.id_patient]);

  useEffect(() => {
    const loadStates = async () => {
      try {
        const data = await getStates();
        setStates(data);
      } catch (err) {
        console.error("Error al cargar estados:", err);
        setError("No se pudieron cargar los estados de los pedidos.");
      }
    };

    loadStates();
  }, []);

  const formatDate = (date: string) => {
    return new Date(`${date.split("T")[0]}T00:00:00`).toLocaleDateString(
      "es-BO",
    );
  };

  const value = (number: number | null) =>
    number === null ? "-" : String(number);

  const printHistory = (history: History) => {
    const printed = PatientPrint(patient, history);

    if (!printed) {
      setError("Permite las ventanas emergentes para imprimir.");
      return;
    }

    setError("");
  };

  const handleCreate = async (data: Omit<History, "id_history">) => {
    try {
      setSaving(true);
      setError("");

      await postHistory({
        ...data,
        id_patient: patient.id_patient,
      });

      setShowForm(false);
      setEditingHistory(null);
      await loadHistory();
    } catch (err) {
      console.error("Error al registrar medición:", err);
      setError("No se pudo registrar la medición.");
    } finally {
      setSaving(false);
    }
  };

  const handleUpdate = async (data: Omit<History, "id_history">) => {
    if (!editingHistory) return;

    try {
      setSaving(true);
      setError("");

      await updateHistory(editingHistory.id_history, {
        fecha_register: data.fecha_register,
        esfera_od: data.esfera_od,
        cilindro_od: data.cilindro_od,
        eje_od: data.eje_od,
        esfera_oi: data.esfera_oi,
        cilindro_oi: data.cilindro_oi,
        eje_oi: data.eje_oi,
        adicion: data.adicion,
        observaciones: data.observaciones,
      });

      setShowForm(false);
      setEditingHistory(null);
      await loadHistory();
    } catch (err) {
      console.error("Error al actualizar medición:", err);
      setError("No se pudo actualizar la medición.");
    } finally {
      setSaving(false);
    }
  };

  const handleCreateOrder = async (
    data: Omit<Order, "id_order" | "balance">,
  ) => {
    try {
      setSaving(true);
      setError("");
      setSuccess("");

      await postOrder(data);

      setShowOrderForm(false);
      setOrderingHistory(null);
      setSuccess("El pedido se registró correctamente.");
    } catch (err) {
      console.error("Error al registrar pedido:", err);
      setError("No se pudo registrar el pedido.");
      throw err;
    } finally {
      setSaving(false);
    }
  };

  const openNewForm = () => {
    setSelectedHistory(null);
    setEditingHistory(null);
    setShowOrderForm(false);
    setSuccess("");
    setError("");
    setShowForm(true);
  };

  const openEditForm = (history: History) => {
    setSelectedHistory(null);
    setEditingHistory(history);
    setShowOrderForm(false);
    setSuccess("");
    setError("");
    setShowForm(true);
  };

  const openOrderForm = (history: History) => {
    setSelectedHistory(null);
    setEditingHistory(null);
    setOrderingHistory(history);
    setShowForm(false);
    setSuccess("");
    setError("");
    setShowOrderForm(true);
  };

  const cancelForm = () => {
    setShowForm(false);
    setEditingHistory(null);
    setError("");
  };

  const cancelOrderForm = () => {
    setShowOrderForm(false);
    setOrderingHistory(null);
    setError("");
  };

  return (
    <main className="p-6">
      <button
        type="button"
        onClick={onBack}
        className="mb-5 text-blue-600 hover:underline"
      >
        ← Volver a pacientes
      </button>

      <h1 className="mb-6 text-2xl font-bold">Expediente del paciente</h1>

      <section className="mb-8 rounded-lg border bg-white p-5">
        <h2 className="mb-4 text-lg font-semibold">Datos del paciente</h2>

        <div className="grid gap-4 sm:grid-cols-2">
          <p>
            <strong>Nombre:</strong> {patient.name_patient}
          </p>
          <p>
            <strong>Apellido:</strong> {patient.last_name_patient}
          </p>
          <p>
            <strong>Carnet:</strong> {patient.carnet_patient ?? "-"}
          </p>
          <p>
            <strong>Teléfono:</strong> {patient.phone_patient ?? "-"}
          </p>
        </div>
      </section>

      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold">
          Historial de medidas ópticas
        </h2>

        {!showForm && !showOrderForm && (
          <button
            type="button"
            onClick={openNewForm}
            className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
          >
            + Nueva medida
          </button>
        )}
      </div>

      {error && <p className="mb-4 text-red-600">{error}</p>}

      {success && (
        <p className="mb-4 rounded border border-green-200 bg-green-50 p-3 text-green-700">
          {success}
        </p>
      )}

      {showForm ? (
        <section className="mb-6 rounded-lg border bg-white p-5">
          <HistoryForm
            patientId={patient.id_patient}
            history={editingHistory}
            onSubmit={editingHistory ? handleUpdate : handleCreate}
            onCancel={cancelForm}
          />
          {saving && (
            <p className="mt-3 text-sm text-gray-500">
              Guardando medición...
            </p>
          )}
        </section>
      ) : showOrderForm && orderingHistory ? (
        <section className="mb-6 rounded-lg border bg-white p-5">
          <h2 className="mb-4 text-lg font-semibold">
            Pedido para la medida del {formatDate(orderingHistory.fecha_register)}
          </h2>

          <OrderForm
            patients={[patient]}
            states={states}
            defaultPatientId={patient.id_patient}
            defaultHistoryId={orderingHistory.id_history}
            onSubmit={handleCreateOrder}
            onCancel={cancelOrderForm}
          />

          {saving && (
            <p className="mt-3 text-sm text-gray-500">
              Guardando pedido...
            </p>
          )}
        </section>
      ) : loading ? (
        <p>Cargando mediciones...</p>
      ) : (
        <div className="overflow-x-auto rounded-lg border">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b bg-gray-100">
                <th className="p-3">Fecha</th>
                <th className="p-3">Acciones</th>
              </tr>
            </thead>

            <tbody>
              {histories.length === 0 ? (
                <tr>
                  <td colSpan={2} className="p-4 text-center">
                    Este paciente todavía no tiene mediciones registradas.
                  </td>
                </tr>
              ) : (
                histories.map((history) => (
                  <tr key={history.id_history} className="border-b">
                    <td className="p-3">
                      {formatDate(history.fecha_register)}
                    </td>

                    <td className="p-3">
                      <div className="flex flex-wrap gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedHistory(history)}
                          className="text-blue-600 hover:underline"
                        >
                          Ver
                        </button>

                        <button
                          type="button"
                          onClick={() => openEditForm(history)}
                          className="text-amber-600 hover:underline"
                        >
                          Editar
                        </button>

                        <button
                          type="button"
                          onClick={() => openOrderForm(history)}
                          className="font-medium text-purple-700 hover:underline"
                        >
                          Realizar pedido
                        </button>

                        <button
                          type="button"
                          onClick={() => printHistory(history)}
                          className="text-green-700 hover:underline"
                        >
                          Imprimir
                        </button>

                        <PatientPDF patient={patient} history={history} />
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      )}

      {selectedHistory && !showForm && !showOrderForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          onClick={() => setSelectedHistory(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="history-detail-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-lg bg-white p-6 shadow-xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 id="history-detail-title" className="text-xl font-bold">
                Detalle de medición
              </h2>

              <button
                type="button"
                onClick={() => setSelectedHistory(null)}
                className="text-gray-500 hover:text-gray-800"
              >
                Cerrar
              </button>
            </div>

            <p className="mb-2">
              <strong>Paciente:</strong> {patient.name_patient}{" "}
              {patient.last_name_patient}
            </p>

            <p className="mb-5">
              <strong>Fecha:</strong>{" "}
              {formatDate(selectedHistory.fecha_register)}
            </p>

            <div className="overflow-x-auto">
              <table className="w-full border-collapse text-center">
                <thead>
                  <tr className="border-b bg-gray-100">
                    <th className="p-3">Medida</th>
                    <th className="p-3">OD</th>
                    <th className="p-3">OI</th>
                  </tr>
                </thead>

                <tbody>
                  <tr className="border-b">
                    <td className="p-3 font-medium">Esfera</td>
                    <td className="p-3">{value(selectedHistory.esfera_od)}</td>
                    <td className="p-3">{value(selectedHistory.esfera_oi)}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3 font-medium">Cilindro</td>
                    <td className="p-3">{value(selectedHistory.cilindro_od)}</td>
                    <td className="p-3">{value(selectedHistory.cilindro_oi)}</td>
                  </tr>
                  <tr className="border-b">
                    <td className="p-3 font-medium">Eje</td>
                    <td className="p-3">{value(selectedHistory.eje_od)}</td>
                    <td className="p-3">{value(selectedHistory.eje_oi)}</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <p className="mt-5">
              <strong>Adición:</strong> {value(selectedHistory.adicion)}
            </p>

            <div className="mt-4">
              <strong>Observaciones:</strong>
              <p className="mt-1 whitespace-pre-wrap">
                {selectedHistory.observaciones || "-"}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-3">
              <button
                type="button"
                onClick={() => openOrderForm(selectedHistory)}
                className="rounded bg-purple-700 px-4 py-2 text-white"
              >
                Realizar pedido
              </button>

              <button
                type="button"
                onClick={() => printHistory(selectedHistory)}
                className="rounded border px-4 py-2"
              >
                Imprimir
              </button>

              <button
                type="button"
                onClick={() => openEditForm(selectedHistory)}
                className="rounded bg-amber-600 px-4 py-2 text-white"
              >
                Editar
              </button>

              <PatientPDF patient={patient} history={selectedHistory} />
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
