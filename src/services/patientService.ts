import { api } from "./api";
import type { Patient } from "../types";

// GET LIST TO PATIENTS
export const getPatients = async (): Promise<Patient[]> => {
  const response = await api.get("/patient", {
    params: {
      select: "*",
      order: "id_patient.desc",
    },
  });

  return response.data;
};

// GET PACIENT BY ID
export const getIdPatient = async (id: number): Promise<Patient> => {
  const response = await api.get("/patient", {
    params: {
      select: "*",
      id_patient: `eq.${id}`,
    },
  });

  if (!response.data.length) {
    throw new Error("Paciente no encontrado");
  }

  return response.data[0];
};

// CREATE NEW PATIENT
export const postPatient = async (
  patient: Omit<Patient, "id_patient" | "created_at">,
): Promise<Patient> => {
  const response = await api.post("/patient", patient, {
    headers: {
      Prefer: "return=representation",
    },
  });

  return response.data[0];
};

// UPDATE PATIENT
export const updatePatient = async (
  id: number,
  patient: Partial<Omit<Patient, "id_patient" | "created_at">>,
): Promise<Patient> => {
  const response = await api.patch("/patient", patient, {
    params: {
      id_patient: `eq.${id}`,
    },
    headers: {
      Prefer: "return=representation",
    },
  });

  if (!response.data.length) {
    throw new Error("No se pudo actualizar el paciente");
  }

  return response.data[0];
};

// DELETE PATIENT
export const deletePatient = async (id: number): Promise<void> => {
  await api.delete("/patient", {
    params: {
      id_patient: `eq.${id}`,
    },
  });
};
