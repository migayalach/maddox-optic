import { useEffect, useState } from "react";
import { getPatients } from "../services";
import type { Patient } from "../types";

export default function Patients() {
  const [patients, setPatients] = useState<Patient[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getPatients()
      .then(setPatients)
      .catch(() => setError("Error al cargar pacientes"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Cargando pacientes...</p>;
  if (error) return <p>{error}</p>;

  return (
    <main className="p-6">
      <h1 className="mb-6 text-2xl font-bold">Pacientes</h1>

      <table className="w-full border-collapse text-left">
        <thead>
          <tr className="border-b">
            <th className="p-3">Nombre</th>
            <th className="p-3">Apellido</th>
            <th className="p-3">Carnet</th>
            <th className="p-3">Teléfono</th>
          </tr>
        </thead>

        <tbody>
          {patients.map((patient) => (
            <tr key={patient.id_patient} className="border-b">
              <td className="p-3">{patient.name_patient}</td>
              <td className="p-3">{patient.last_name_patient}</td>
              <td className="p-3">{patient.carnet_patient ?? "-"}</td>
              <td className="p-3">{patient.phone_patient ?? "-"}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </main>
  );
}
