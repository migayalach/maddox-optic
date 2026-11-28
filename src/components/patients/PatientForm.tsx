import { useEffect, useState } from "react";
import type { Patient } from "../../types";

interface PatientFormProps {
  patient?: Patient | null;
  onSubmit: (
    patient: Omit<Patient, "id_patient" | "created_at">,
  ) => Promise<void>;
  onCancel: () => void;
}

export default function PatientForm({
  patient,
  onSubmit,
  onCancel,
}: PatientFormProps) {
  const [formData, setFormData] = useState({
    name_patient: "",
    last_name_patient: "",
    carnet_patient: "",
    phone_patient: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (patient) {
      setFormData({
        name_patient: patient.name_patient,
        last_name_patient: patient.last_name_patient,
        carnet_patient: patient.carnet_patient ?? "",
        phone_patient: patient.phone_patient ?? "",
      });
    }
  }, [patient]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      setLoading(true);

      await onSubmit({
        ...formData,
        carnet_patient: formData.carnet_patient || null,
        phone_patient: formData.phone_patient || null,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{patient ? "Editar paciente" : "Nuevo paciente"}</h2>

      <input
        name="name_patient"
        placeholder="Nombre"
        value={formData.name_patient}
        onChange={handleChange}
        required
      />

      <input
        name="last_name_patient"
        placeholder="Apellido"
        value={formData.last_name_patient}
        onChange={handleChange}
        required
      />

      <input
        name="carnet_patient"
        placeholder="Carnet"
        value={formData.carnet_patient}
        onChange={handleChange}
      />

      <input
        name="phone_patient"
        placeholder="Teléfono"
        value={formData.phone_patient}
        onChange={handleChange}
      />

      <button type="submit" disabled={loading}>
        {loading ? "Guardando..." : "Guardar"}
      </button>

      <button type="button" onClick={onCancel}>
        Cancelar
      </button>
    </form>
  );
}
