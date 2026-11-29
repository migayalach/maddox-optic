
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
    <div className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b bg-gray-100">
            <th className="p-3">Nombre</th>
            <th className="p-3">Apellido</th>
            <th className="p-3">Carnet</th>
            <th className="p-3">Teléfono</th>
            <th className="p-3">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {patients.length === 0 ? (
            <tr>
              <td colSpan={5} className="p-4 text-center">
                No hay pacientes registrados.
              </td>
            </tr>
          ) : (
            patients.map((patient) => (
              <tr key={patient.id_patient} className="border-b">
                <td className="p-3">{patient.name_patient}</td>
                <td className="p-3">{patient.last_name_patient}</td>
                <td className="p-3">{patient.carnet_patient ?? "-"}</td>
                <td className="p-3">{patient.phone_patient ?? "-"}</td>
                <td className="p-3">
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => onEdit(patient)}
                      className="text-blue-600"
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
                      className="font-medium text-green-700"
                    >
                      Ver historial
                    </button>
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
