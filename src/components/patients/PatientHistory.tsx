import { useEffect, useState } from "react";
import type { History, Order, Patient, State } from "../../types";
import {
  getHistoriesByPatient,
  postHistory,
  updateHistory,
} from "../../services/historyService";
import { getStates } from "../../services/stateService";
import { postOrder, getOrdersByPatient } from "../../services/orderService";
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
  const [orders, setOrders] = useState<Order[]>([]);

  const loadHistory = async () => {
    try {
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
    let active = true;

    const fetchHistory = async () => {
      try {
        const data = await getHistoriesByPatient(patient.id_patient);

        if (active) {
          setHistories(
            [...data].sort(
              (a, b) =>
                new Date(b.fecha_register).getTime() -
                new Date(a.fecha_register).getTime(),
            ),
          );
          setError("");
        }
      } catch (err) {
        if (active) {
          console.error("Error al cargar historial:", err);
          setError("No se pudo cargar el historial del paciente.");
        }
      } finally {
        if (active) setLoading(false);
      }
    };

    fetchHistory();

    return () => {
      active = false;
    };
  }, [patient.id_patient]);

  useEffect(() => {
    let active = true;

    const loadStates = async () => {
      try {
        const data = await getStates();

        if (active) {
          setStates(data);
        }
      } catch (err) {
        if (active) {
          console.error("Error al cargar estados:", err);
          setError("No se pudieron cargar los estados de los pedidos.");
        }
      }
    };

    loadStates();

    return () => {
      active = false;
    };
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
    setOrderingHistory(null);
    setShowOrderForm(false);
    setSuccess("");
    setError("");
    setShowForm(true);
  };

  const openEditForm = (history: History) => {
    setSelectedHistory(null);
    setEditingHistory(history);
    setOrderingHistory(null);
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

  useEffect(() => {
    getOrdersByPatient(patient.id_patient)
      .then(setOrders)
      .catch((err) => console.error("Error al cargar pedidos:", err));
  }, [patient.id_patient]);

  const actionButton =
    "inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-slate-100";

  const getPDFOrder = (history: History) => {
    const order = orders.find((item) => item.id_history === history.id_history);

    if (!order) return {};

    return {
      numero: `MDO-${order.id_order}`,
      total: order.total,
      a_cuenta: order.account,
      saldo: order.balance,
      fecha_entrega: order.delivery_date ?? "",
    };
  };

  return (
    <main className="min-w-0 space-y-6 p-4 sm:p-6 lg:p-8">
      <button
        type="button"
        onClick={onBack}
        className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-100"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={2}
          stroke="currentColor"
          className="h-4 w-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15.75 19.5 8.25 12l7.5-7.5"
          />
        </svg>
        Volver a pacientes
      </button>

      <h1>Expediente del paciente</h1>

      <section className="card p-4 sm:p-5">
        <h2 className="mb-4">Datos del paciente</h2>

        <div className="grid min-w-0 gap-4 sm:grid-cols-2">
          <p>
            <strong>Nombre:</strong> {patient.name_patient}
          </p>
          <p>
            <strong>Apellido:</strong> {patient.last_name_patient}
          </p>
          <p>
            <strong>Edad:</strong>{" "}
            {patient.age_patient !== null && patient.age_patient !== undefined
              ? `${patient.age_patient} años`
              : "-"}
          </p>
          <p>
            <strong>Carnet:</strong> {patient.carnet_patient ?? "-"}
          </p>
          <p>
            <strong>Teléfono:</strong> {patient.phone_patient ?? "-"}
          </p>
        </div>
      </section>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h2>Historial de medidas ópticas</h2>

        {!showForm && !showOrderForm && (
          <button
            type="button"
            onClick={openNewForm}
            className="btn-primary w-full sm:w-auto"
          >
            + Nueva medida
          </button>
        )}
      </div>

      {error && <p className="message-error">{error}</p>}
      {success && <p className="message-success">{success}</p>}

      {loading ? (
        <p className="py-6 text-center text-slate-500">
          Cargando mediciones...
        </p>
      ) : (
        <>
          <div className="space-y-3 md:hidden">
            {histories.length === 0 ? (
              <div className="card p-5 text-center text-slate-500">
                Este paciente todavía no tiene mediciones registradas.
              </div>
            ) : (
              histories.map((history) => (
                <article
                  key={history.id_history}
                  className="card space-y-4 p-4"
                >
                  <div>
                    <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                      Fecha de medición
                    </p>
                    <p className="mt-1 font-semibold text-slate-800">
                      {formatDate(history.fecha_register)}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => setSelectedHistory(history)}
                      className={actionButton}
                    >
                      Ver
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditForm(history)}
                      className={actionButton}
                    >
                      Editar
                    </button>

                    <button
                      type="button"
                      onClick={() => openOrderForm(history)}
                      className={actionButton}
                    >
                      Realizar pedido
                    </button>

                    <button
                      type="button"
                      onClick={() => printHistory(history)}
                      className={actionButton}
                    >
                      Imprimir
                    </button>

                    <PatientPDF
                      patient={patient}
                      history={history}
                      order={getPDFOrder(history)}
                    />
                  </div>
                </article>
              ))
            )}
          </div>

          <div className="table-container hidden md:block">
            <table className="table-standard">
              <thead>
                <tr>
                  <th>Fecha</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {histories.length === 0 ? (
                  <tr>
                    <td colSpan={2} className="p-6 text-center text-slate-500">
                      Este paciente todavía no tiene mediciones registradas.
                    </td>
                  </tr>
                ) : (
                  histories.map((history) => (
                    <tr key={history.id_history}>
                      <td>{formatDate(history.fecha_register)}</td>
                      <td>
                        <div className="flex flex-wrap gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedHistory(history)}
                            className="rounded-lg bg-[#246B78] px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#1C5661]"
                          >
                            Ver
                          </button>

                          <button
                            type="button"
                            onClick={() => openEditForm(history)}
                            className="rounded-lg bg-[#B96F52] px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#9F5B42]"
                          >
                            Editar
                          </button>

                          <button
                            type="button"
                            onClick={() => openOrderForm(history)}
                            className="rounded-lg bg-[#657B55] px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#526644]"
                          >
                            Realizar pedido
                          </button>

                          <button
                            type="button"
                            onClick={() => printHistory(history)}
                            className="rounded-lg bg-[#78658D] px-3 py-2 text-xs font-semibold text-white shadow-sm transition hover:bg-[#625174]"
                          >
                            Imprimir
                          </button>

                          <PatientPDF
                            patient={patient}
                            history={history}
                            order={getPDFOrder(history)}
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
      )}

      {showForm && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-3 sm:p-4"
          onClick={cancelForm}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="history-form-title"
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white p-4 shadow-xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h2 id="history-form-title">
                  {editingHistory
                    ? "Editar medida óptica"
                    : "Nueva medida óptica"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {editingHistory
                    ? "Modifica las medidas del paciente."
                    : "Registra las medidas ópticas del paciente."}
                </p>
              </div>

              <button
                type="button"
                onClick={cancelForm}
                className="rounded-lg px-3 py-2 text-2xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
              >
                ×
              </button>
            </div>

            <HistoryForm
              key={editingHistory?.id_history ?? "new-history"}
              patientId={patient.id_patient}
              history={editingHistory}
              onSubmit={editingHistory ? handleUpdate : handleCreate}
              onCancel={cancelForm}
            />

            {saving && (
              <p className="mt-3 text-sm text-slate-500">
                Guardando medición...
              </p>
            )}
          </section>
        </div>
      )}

      {showOrderForm && orderingHistory && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-3 sm:p-4"
          onClick={cancelOrderForm}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="order-form-title"
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-xl bg-white p-4 shadow-xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <h2 id="order-form-title">Nuevo pedido</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Pedido para la medida del{" "}
                  {formatDate(orderingHistory.fecha_register)}
                </p>
              </div>

              <button
                type="button"
                onClick={cancelOrderForm}
                className="rounded-lg px-3 py-2 text-2xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
              >
                ×
              </button>
            </div>

            <OrderForm
              patients={[patient]}
              states={states}
              defaultPatientId={patient.id_patient}
              defaultHistoryId={orderingHistory.id_history}
              onSubmit={handleCreateOrder}
              onCancel={cancelOrderForm}
            />

            {saving && (
              <p className="mt-3 text-sm text-slate-500">Guardando pedido...</p>
            )}
          </section>
        </div>
      )}

      {selectedHistory && !showForm && !showOrderForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4"
          onClick={() => setSelectedHistory(null)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="history-detail-title"
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-4 shadow-xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between gap-4">
              <h2 id="history-detail-title">Detalle de medición</h2>

              <button
                type="button"
                onClick={() => setSelectedHistory(null)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
              >
                Cerrar
              </button>
            </div>

            <div className="mb-5 space-y-2 text-sm">
              <p>
                <strong>Paciente:</strong> {patient.name_patient}{" "}
                {patient.last_name_patient}
              </p>
              <p>
                <strong>Fecha:</strong>{" "}
                {formatDate(selectedHistory.fecha_register)}
              </p>
            </div>

            <div className="overflow-x-auto rounded-lg border border-gray-200">
              <table className="w-full min-w-[360px] border-collapse text-center text-sm">
                <thead className="bg-slate-100 text-slate-700">
                  <tr>
                    <th className="p-3">Medida</th>
                    <th className="p-3">OD</th>
                    <th className="p-3">OI</th>
                  </tr>
                </thead>

                <tbody>
                  <tr className="border-t">
                    <td className="p-3 font-medium">Esfera</td>
                    <td className="p-3">{value(selectedHistory.esfera_od)}</td>
                    <td className="p-3">{value(selectedHistory.esfera_oi)}</td>
                  </tr>
                  <tr className="border-t">
                    <td className="p-3 font-medium">Cilindro</td>
                    <td className="p-3">
                      {value(selectedHistory.cilindro_od)}
                    </td>
                    <td className="p-3">
                      {value(selectedHistory.cilindro_oi)}
                    </td>
                  </tr>
                  <tr className="border-t">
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
              <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">
                {selectedHistory.observaciones || "-"}
              </p>
            </div>

            <div className="mt-6 flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => openOrderForm(selectedHistory)}
                className={actionButton}
              >
                Realizar pedido
              </button>

              <button
                type="button"
                onClick={() => printHistory(selectedHistory)}
                className="btn-secondary"
              >
                Imprimir
              </button>

              <button
                type="button"
                onClick={() => openEditForm(selectedHistory)}
                className={actionButton}
              >
                Editar
              </button>

              <PatientPDF
                patient={patient}
                history={selectedHistory}
                order={getPDFOrder(selectedHistory)}
              />
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
