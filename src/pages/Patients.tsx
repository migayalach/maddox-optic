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
import PatientFilters from "../components/patients/PatientFilters";

export default function Patients() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null);
  const [historyPatient, setHistoryPatient] = useState<Patient | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [nameFilter, setNameFilter] = useState("");
  const [carnetFilter, setCarnetFilter] = useState("");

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

  const filteredPatients = patients.filter((patient) => {
    const fullName =
      `${patient.name_patient} ${patient.last_name_patient}`.toLowerCase();

    const matchesName = fullName.includes(nameFilter.trim().toLowerCase());

    const matchesCarnet = (patient.carnet_patient ?? "")
      .toLowerCase()
      .includes(carnetFilter.trim().toLowerCase());

    return matchesName && matchesCarnet;
  });

  const handleCreate = async (
    patient: Omit<Patient, "id_patient" | "created_at">,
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
    patient: Omit<Patient, "id_patient" | "created_at">,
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
    <main className="page-container">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1>Pacientes</h1>
          <p className="page-description">Gestión de pacientes registrados</p>
        </div>

        <button
          type="button"
          onClick={() => {
            setSelectedPatient(null);
            setError("");
            setShowForm(true);
          }}
          className="btn-primary w-full sm:w-auto"
        >
          Nuevo paciente
        </button>
      </div>

      {error && <p className="message-error">{error}</p>}

      <PatientFilters
        nameFilter={nameFilter}
        carnetFilter={carnetFilter}
        onNameChange={setNameFilter}
        onCarnetChange={setCarnetFilter}
      />

      {loading ? (
        <p className="py-6 text-sm text-gray-500">Cargando pacientes...</p>
      ) : (
        <PatientTable
          patients={filteredPatients}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onViewHistory={setHistoryPatient}
        />
      )}

      {showForm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 sm:p-6"
          onClick={handleCancel}
        >
          <div
            className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white p-4 shadow-xl sm:p-6"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-5 flex items-center justify-between gap-3">
              <h2>{selectedPatient ? "Editar paciente" : "Nuevo paciente"}</h2>

              <button
                type="button"
                onClick={handleCancel}
                className="rounded-lg px-3 py-1 text-2xl text-gray-500 hover:bg-gray-100 hover:text-slate-800"
                aria-label="Cerrar"
              >
                &times;
              </button>
            </div>

            <PatientForm
              patient={selectedPatient}
              onSubmit={selectedPatient ? handleUpdate : handleCreate}
              onCancel={handleCancel}
            />
          </div>
        </div>
      )}
    </main>
  );
}
