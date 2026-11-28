import { api } from "./api";
import type { History } from "../types";

// GET ALL HISTORIES
export const getHistories = async (): Promise<History[]> => {
  const response = await api.get("/historial", {
    params: {
      select: "*",
      order: "fecha_register.desc",
    },
  });

  return response.data;
};

// GET HISTORY BY ID
export const getHistoryById = async (id: number): Promise<History> => {
  const response = await api.get("/historial", {
    params: {
      select: "*",
      id_history: `eq.${id}`,
    },
  });

  if (!response.data.length) {
    throw new Error("Historial no encontrado");
  }

  return response.data[0];
};

// GET HISTORIES BY PATIENT
export const getHistoriesByPatient = async (
  idPatient: number,
): Promise<History[]> => {
  const response = await api.get("/historial", {
    params: {
      select: "*",
      id_patient: `eq.${idPatient}`,
      order: "fecha_register.desc",
    },
  });

  return response.data;
};

// CREATE HISTORY
export const postHistory = async (
  history: Omit<History, "id_history">,
): Promise<History> => {
  const response = await api.post("/historial", history, {
    headers: {
      Prefer: "return=representation",
    },
  });

  return response.data[0];
};

// UPDATE HISTORY
export const updateHistory = async (
  id: number,
  history: Partial<Omit<History, "id_history" | "id_patient">>,
): Promise<History> => {
  const response = await api.patch("/historial", history, {
    params: {
      id_history: `eq.${id}`,
    },
    headers: {
      Prefer: "return=representation",
    },
  });

  if (!response.data.length) {
    throw new Error("No se pudo actualizar el historial");
  }

  return response.data[0];
};

// DELETE HISTORY
export const deleteHistory = async (id: number): Promise<void> => {
  await api.delete("/historial", {
    params: {
      id_history: `eq.${id}`,
    },
  });
};
