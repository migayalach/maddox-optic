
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
  const [showForm, setShowForm] = useState(false);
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

  const handleCreate = async (
    history: Omit<History, "id_history">
  ) => {
    try {
      await postHistory(history);
      setShowForm(false);
      setSelectedPatientId("");
      await loadData();
    } catch (error) {
      console.error("Error al registrar historial:", error);
      setError("Error al registrar historial");
    }
  };

  const handleUpdate = async (
    history: Omit<History, "id_history">
  ) => {
    if (!selectedHistory) return;

    try {
      const { id_patient, ...historyData } = history;

      await updateHistory(selectedHistory.id_history, historyData);

      setSelectedHistory(null);
      setSelectedPatientId("");
      setShowForm(false);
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
    setShowForm(true);
  };

  const handleCancel = () => {
    setSelectedHistory(null);
    setSelectedPatientId("");
    setShowForm(false);
    setError("");
  };

  const handleNew = () => {
    setSelectedHistory(null);
    setSelectedPatientId("");
    setError("");
    setShowForm(true);
  };

  return (
    <main className="p-6">
      <h1 className="mb-6 text-2xl font-bold">
        Historial de medidas ópticas
      </h1>

      {error && (
        <p className="mb-4 text-red-600">{error}</p>
      )}

      {!showForm && (
        <button
          type="button"
          onClick={handleNew}
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          Nuevo historial
        </button>
      )}

      {showForm && (
        <div className="space-y-4">
          {!selectedHistory && (
            <div className="max-w-3xl">
              <label className="mb-1 block">
                Seleccionar paciente
              </label>

              <select
                value={selectedPatientId}
                onChange={(e) => setSelectedPatientId(e.target.value)}
                className="w-full rounded border p-2"
              >
                <option value="">Seleccionar paciente</option>

                {patients.map((patient) => (
                  <option
                    key={patient.id_patient}
                    value={patient.id_patient}
                  >
                    {patient.name_patient} {patient.last_name_patient}
                  </option>
                ))}
              </select>
            </div>
          )}

          {selectedPatientId && (
            <HistoryForm
              patientId={
                selectedHistory?.id_patient ??
                Number(selectedPatientId)
              }
              history={selectedHistory}
              onSubmit={
                selectedHistory ? handleUpdate : handleCreate
              }
              onCancel={handleCancel}
            />
          )}

          {!selectedPatientId && !selectedHistory && (
            <p className="text-sm text-gray-500">
              Selecciona un paciente para registrar sus medidas.
            </p>
          )}

          <button
            type="button"
            onClick={handleCancel}
            className="rounded border px-4 py-2"
          >
            Cancelar
          </button>
        </div>
      )}

      {loading ? (
        <p className="mt-6">Cargando historiales...</p>
      ) : (
        !showForm && (
          <HistoryTable
            histories={histories}
            patients={patients}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />
        )
      )}
    </main>
  );
}
