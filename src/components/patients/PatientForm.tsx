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
    age_patient: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    setFormData({
      name_patient: patient?.name_patient ?? "",
      last_name_patient: patient?.last_name_patient ?? "",
      carnet_patient: patient?.carnet_patient ?? "",
      phone_patient: patient?.phone_patient ?? "",
      age_patient: patient?.age_patient?.toString() ?? "",
    });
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
        age_patient: formData.age_patient
          ? Number(formData.age_patient)
          : null,
        carnet_patient: formData.carnet_patient || null,
        phone_patient: formData.phone_patient || null,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label htmlFor="name_patient" className="form-label">
          Nombre
        </label>
        <input
          id="name_patient"
          name="name_patient"
          type="text"
          placeholder="Ingrese el nombre"
          value={formData.name_patient}
          onChange={handleChange}
          className="form-input"
          required
        />
      </div>

      <div>
        <label htmlFor="last_name_patient" className="form-label">
          Apellido
        </label>
        <input
          id="last_name_patient"
          name="last_name_patient"
          type="text"
          placeholder="Ingrese el apellido"
          value={formData.last_name_patient}
          onChange={handleChange}
          className="form-input"
          required
        />
      </div>

      <div>
        <label htmlFor="age_patient" className="form-label">
          Edad
        </label>
        <input
          id="age_patient"
          name="age_patient"
          type="number"
          placeholder="Ingrese la edad"
          value={formData.age_patient}
          onChange={handleChange}
          className="form-input"
          min="0"
          max="120"
          step="1"
        />
      </div>

      <div>
        <label htmlFor="carnet_patient" className="form-label">
          Carnet de identidad
        </label>
        <input
          id="carnet_patient"
          name="carnet_patient"
          type="text"
          placeholder="Ingrese el carnet"
          value={formData.carnet_patient}
          onChange={handleChange}
          className="form-input"
        />
      </div>

      <div>
        <label htmlFor="phone_patient" className="form-label">
          Teléfono
        </label>
        <input
          id="phone_patient"
          name="phone_patient"
          type="tel"
          placeholder="Ingrese el teléfono"
          value={formData.phone_patient}
          onChange={handleChange}
          className="form-input"
        />
      </div>

      <div className="flex flex-col-reverse gap-2 pt-2 sm:flex-row sm:justify-end">
        <button
          type="button"
          onClick={onCancel}
          disabled={loading}
          className="btn-secondary"
        >
          Cancelar
        </button>

        <button type="submit" disabled={loading} className="btn-primary">
          {loading ? "Guardando..." : "Guardar"}
        </button>
      </div>
    </form>
  );
}