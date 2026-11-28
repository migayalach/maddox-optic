import type { History, Patient } from "../../types";
import HistoryDelete from "./HistoryDelete";

interface HistoryTableProps {
  histories: History[];
  patients: Patient[];
  onEdit: (history: History) => void;
  onDelete: (id: number) => Promise<void>;
}

export default function HistoryTable({
  histories,
  patients,
  onEdit,
  onDelete,
}: HistoryTableProps) {
  const getPatientName = (idPatient: number) => {
    const patient = patients.find((item) => item.id_patient === idPatient);

    return patient
      ? `${patient.name_patient} ${patient.last_name_patient}`
      : "Paciente no encontrado";
  };

  return (
    <div className="mt-6 overflow-x-auto">
      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b bg-gray-100">
            <th className="p-3">Paciente</th>
            <th className="p-3">Fecha</th>
            <th className="p-3">Esfera OD</th>
            <th className="p-3">Cilindro OD</th>
            <th className="p-3">Eje OD</th>
            <th className="p-3">Esfera OI</th>
            <th className="p-3">Cilindro OI</th>
            <th className="p-3">Eje OI</th>
            <th className="p-3">Adición</th>
            <th className="p-3">Acciones</th>
          </tr>
        </thead>

        <tbody>
          {histories.length === 0 ? (
            <tr>
              <td colSpan={10} className="p-4 text-center">
                No hay historiales registrados.
              </td>
            </tr>
          ) : (
            histories.map((history) => (
              <tr key={history.id_history} className="border-b">
                <td className="p-3">{getPatientName(history.id_patient)}</td>
                <td className="p-3">{history.fecha_register}</td>
                <td className="p-3">{history.esfera_od ?? "-"}</td>
                <td className="p-3">{history.cilindro_od ?? "-"}</td>
                <td className="p-3">{history.eje_od ?? "-"}</td>
                <td className="p-3">{history.esfera_oi ?? "-"}</td>
                <td className="p-3">{history.cilindro_oi ?? "-"}</td>
                <td className="p-3">{history.eje_oi ?? "-"}</td>
                <td className="p-3">{history.adicion ?? "-"}</td>
                <td className="p-3">
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => onEdit(history)}
                      className="text-blue-600"
                    >
                      Editar
                    </button>

                    <HistoryDelete
                      historyId={history.id_history}
                      onDelete={onDelete}
                    />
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
