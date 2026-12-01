import { useEffect, useState } from "react";
import {
  getHistories,
  postHistory,
  updateHistory,
  deleteHistory,
  getPatients,
} from "../services";

import type { History, Patient } from "../types";
import HistoryForm from "../components/history/HistoryForm";
import HistoryTable from "../components/history/HistoryTable";

export default function HistoryPage() {
  const [histories, setHistories] = useState<History[]>([]);
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedHistory, setSelectedHistory] = useState<History | null>(null);
  const [selectedPatientId, setSelectedPatientId] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const [historyData, patientData] = await Promise.all([
        getHistories(),
        getPatients(),
      ]);

      setHistories(historyData);
      setPatients(patientData);
    } catch (error) {
      console.error("Error al cargar datos:", error);
      setError("Error al cargar los historiales");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleCreate = async (history: Omit<History, "id_history">) => {
    try {
      await postHistory(history);
      handleCancel();
      await loadData();
    } catch (error) {
      console.error("Error al registrar historial:", error);
      setError("Error al registrar historial");
    }
  };

  const handleUpdate = async (history: Omit<History, "id_history">) => {
    if (!selectedHistory) return;

    try {
      const { id_patient, ...historyData } = history;

      await updateHistory(selectedHistory.id_history, historyData);

      handleCancel();
      await loadData();
    } catch (error) {
      console.error("Error al actualizar historial:", error);
      setError("Error al actualizar historial");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      setError("");
      await deleteHistory(id);
      await loadData();
    } catch (error) {
      console.error("Error al eliminar historial:", error);
      setError("Error al eliminar historial");
    }
  };

  const handleEdit = (history: History) => {
    setError("");
    setSelectedHistory(history);
    setSelectedPatientId(String(history.id_patient));
    setShowModal(true);
  };

  const handleCancel = () => {
    setSelectedHistory(null);
    setSelectedPatientId("");
    setShowModal(false);
  };

  const handleNew = () => {
    setSelectedHistory(null);
    setSelectedPatientId("");
    setError("");
    setShowModal(true);
  };

  return (
    <main className="page-container">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1>Historial de medidas ópticas</h1>
          <p className="page-description">
            Consulta y administra las medidas ópticas de tus pacientes.
          </p>
        </div>

        <button
          type="button"
          onClick={handleNew}
          className="btn-primary w-full sm:w-auto"
        >
          + Nuevo historial
        </button>
      </div>

      {error && <p className="message-error">{error}</p>}

      {loading ? (
        <p className="py-8 text-center text-slate-500">
          Cargando historiales...
        </p>
      ) : (
        <HistoryTable
          histories={histories}
          patients={patients}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-4"
          onClick={handleCancel}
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
                  {selectedHistory
                    ? "Editar medida óptica"
                    : "Nueva medida óptica"}
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  {selectedHistory
                    ? "Modifica los datos del historial."
                    : "Registra las medidas ópticas del paciente."}
                </p>
              </div>

              <button
                type="button"
                onClick={handleCancel}
                className="shrink-0 rounded-lg px-3 py-2 text-2xl text-slate-500 transition hover:bg-slate-100 hover:text-slate-800"
              >
                ×
              </button>
            </div>

            {!selectedHistory && (
              <div className="mb-5">
                <label className="form-label">Seleccionar paciente</label>

                <select
                  value={selectedPatientId}
                  onChange={(e) => setSelectedPatientId(e.target.value)}
                  className="form-input"
                >
                  <option value="">Seleccionar paciente</option>

                  {patients.map((patient) => (
                    <option key={patient.id_patient} value={patient.id_patient}>
                      {patient.name_patient} {patient.last_name_patient}
                    </option>
                  ))}
                </select>
              </div>
            )}

            {selectedPatientId && (
              <HistoryForm
                key={selectedHistory?.id_history ?? selectedPatientId}
                patientId={
                  selectedHistory?.id_patient ?? Number(selectedPatientId)
                }
                history={selectedHistory}
                onSubmit={selectedHistory ? handleUpdate : handleCreate}
                onCancel={handleCancel}
              />
            )}

            {!selectedPatientId && !selectedHistory && (
              <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-500">
                Selecciona un paciente para registrar sus medidas ópticas.
              </p>
            )}
          </section>
        </div>
      )}
    </main>
  );
}
