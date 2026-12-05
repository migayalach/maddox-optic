import type { Patient } from "../../types";
import PatientDelete from "./PatientDelete";

interface PatientTableProps {
  patients: Patient[];
  onEdit: (patient: Patient) => void;
  onDelete: (id: number) => Promise<void>;
  onViewHistory: (patient: Patient) => void;
}

export default function PatientTable({
  patients,
  onEdit,
  onDelete,
  onViewHistory,
}: PatientTableProps) {
  return (
    <div className="mt-6 min-w-0">
      {patients.length === 0 ? (
        <p className="card p-6 text-center text-sm text-gray-500">
          No hay pacientes registrados.
        </p>
      ) : (
        <>
          {/* Vista móvil */}
          <div className="space-y-3 md:hidden">
            {patients.map((patient) => (
              <article key={patient.id_patient} className="card min-w-0 p-4">
                <div className="mb-3 min-w-0">
                  <h3 className="break-words font-semibold text-slate-800">
                    {patient.name_patient} {patient.last_name_patient}
                  </h3>
                  <p className="mt-1 text-xs text-gray-400">
                    Paciente #{patient.id_patient}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 text-sm sm:grid-cols-2">
                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Edad</p>
                    <p className="text-slate-700">
                      {patient.age_patient !== null &&
                      patient.age_patient !== undefined
                        ? `${patient.age_patient} años`
                        : "-"}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Carnet</p>
                    <p className="break-words text-slate-700">
                      {patient.carnet_patient ?? "-"}
                    </p>
                  </div>

                  <div className="min-w-0">
                    <p className="text-xs text-gray-400">Teléfono</p>
                    <p className="break-words text-slate-700">
                      {patient.phone_patient ?? "-"}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap gap-2 border-t border-gray-100 pt-3">
                  <button
                    type="button"
                    onClick={() => onEdit(patient)}
                    className="btn-secondary"
                  >
                    Editar
                  </button>

                  <PatientDelete
                    patientId={patient.id_patient}
                    onDelete={onDelete}
                  />

                  <button
                    type="button"
                    onClick={() => onViewHistory(patient)}
                    className="rounded-lg bg-green-50 px-3 py-2 text-sm font-medium text-green-700 transition-colors hover:bg-green-100"
                  >
                    Ver historial
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Vista desktop */}
          <div className="table-container hidden md:block">
            <table className="table-standard">
              <thead>
                <tr>
                  <th>Nombre</th>
                  <th>Apellido</th>
                  <th>Edad</th>
                  <th>Carnet</th>
                  <th>Teléfono</th>
                  <th>Acciones</th>
                </tr>
              </thead>

              <tbody>
                {patients.map((patient) => (
                  <tr key={patient.id_patient}>
                    <td>{patient.name_patient}</td>
                    <td>{patient.last_name_patient}</td>
                    <td>
                      {patient.age_patient !== null &&
                      patient.age_patient !== undefined
                        ? `${patient.age_patient} años`
                        : "-"}
                    </td>
                    <td>{patient.carnet_patient ?? "-"}</td>
                    <td>{patient.phone_patient ?? "-"}</td>
                    <td>
                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => onEdit(patient)}
                          className="inline-flex items-center gap-2 rounded-lg bg-slate-800 px-3 py-2 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-slate-700 hover:shadow-md"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.8}
                            stroke="currentColor"
                            className="h-4 w-4"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M19.5 7.125 16.875 4.5M18 14v4.125A2.625 2.625 0 0 1 15.375 20.75H5.625A2.625 2.625 0 0 1 3 18.125v-9.75A2.625 2.625 0 0 1 5.625 5.75H9.75"
                            />
                          </svg>
                          Editar
                        </button>

                        <PatientDelete
                          patientId={patient.id_patient}
                          onDelete={onDelete}
                        />

                        <button
                          type="button"
                          onClick={() => onViewHistory(patient)}
                          className="inline-flex items-center gap-2 rounded-lg bg-green-600 px-3 py-2 text-sm font-medium text-white shadow-sm transition-all hover:-translate-y-0.5 hover:bg-green-700 hover:shadow-md"
                        >
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.8}
                            stroke="currentColor"
                            className="h-4 w-4"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9 5.25H7.5A2.25 2.25 0 0 0 5.25 7.5v12A2.25 2.25 0 0 0 7.5 21.75h9a2.25 2.25 0 0 0 2.25-2.25v-12A2.25 2.25 0 0 0 16.5 5.25H15"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M9 5.25A2.25 2.25 0 0 1 11.25 3h1.5A2.25 2.25 0 0 1 15 5.25v1.5H9v-1.5ZM9 12h6m-6 4h6"
                            />
                          </svg>
                          Ver historial
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </div>
  );
}
