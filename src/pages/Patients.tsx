
import { useEffect, useState } from "react";
import {
  getPatients,
  postPatient,
  updatePatient,
  deletePatient,
} from "../services";
import type { Patient } from "../types";
import PatientForm from "../components/patients/PatientForm";
import PatientTable from "../components/patients/PatientTable";
import PatientHistory from "../components/patients/PatientHistory";

export default function Patients() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [historyPatient, setHistoryPatient] = useState<Patient | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadPatients = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getPatients();
      setPatients(data);
    } catch (error) {
      console.error("Error al cargar pacientes:", error);
      setError("Error al cargar pacientes");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPatients();
  }, []);

  const handleCreate = async (
    patient: Omit<Patient, "id_patient" | "created_at">
  ) => {
    try {
      await postPatient(patient);
      setShowForm(false);
      await loadPatients();
    } catch (error) {
      console.error("Error al registrar paciente:", error);
      setError("Error al registrar paciente");
    }
  };

  const handleUpdate = async (
    patient: Omit<Patient, "id_patient" | "created_at">
  ) => {
    if (!selectedPatient) return;

    try {
      await updatePatient(selectedPatient.id_patient, patient);
      setSelectedPatient(null);
      setShowForm(false);
      await loadPatients();
    } catch (error) {
      console.error("Error al actualizar paciente:", error);
      setError("Error al actualizar paciente");
    }
  };

  const handleDelete = async (id: number) => {
    try {
      setError("");
      await deletePatient(id);
      await loadPatients();
    } catch (error) {
      console.error("Error al eliminar paciente:", error);
      setError("Error al eliminar paciente");
    }
  };

  const handleEdit = (patient: Patient) => {
    setError("");
    setSelectedPatient(patient);
    setShowForm(true);
  };

  const handleCancel = () => {
    setSelectedPatient(null);
    setShowForm(false);
    setError("");
  };

  if (historyPatient) {
    return (
      <PatientHistory
        patient={historyPatient}
        onBack={() => setHistoryPatient(null)}
      />
    );
  }

  return (
    <main className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Pacientes</h1>

      {error && (
        <p className="mb-4 text-red-600">{error}</p>
      )}

      {!showForm && (
        <button
          type="button"
          onClick={() => {
            setSelectedPatient(null);
            setError("");
            setShowForm(true);
          }}
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          Nuevo paciente
        </button>
      )}

      {showForm && (
        <PatientForm
          patient={selectedPatient}
          onSubmit={selectedPatient ? handleUpdate : handleCreate}
          onCancel={handleCancel}
        />
      )}

      {loading ? (
        <p className="mt-6">Cargando pacientes...</p>
      ) : (
        !showForm && (
          <PatientTable
            patients={patients}
            onEdit={handleEdit}
            onDelete={handleDelete}
            onViewHistory={setHistoryPatient}
          />
        )
      )}
    </main>
  );
}
