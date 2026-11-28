import { api } from "./api";
import type { State } from "../types";

export const getStates = async (): Promise<State[]> => {
  const response = await api.get("/estado", {
    params: {
      select: "*",
      order: "id_state.asc",
    },
  });

  return response.data;
};