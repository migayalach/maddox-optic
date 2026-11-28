
import { api } from "./api";
import type { Order } from "../types";

// GET ALL ORDERS
export const getOrders = async (): Promise<Order[]> => {
  const response = await api.get("/orders", {
    params: {
      select: "*",
      order: "date_order.desc",
    },
  });

  return response.data;
};

// GET ORDER BY ID
export const getOrderById = async (
  id: number
): Promise<Order> => {
  const response = await api.get("/orders", {
    params: {
      select: "*",
      id_order: `eq.${id}`,
    },
  });

  if (!response.data.length) {
    throw new Error("Pedido no encontrado");
  }

  return response.data[0];
};

// GET ORDERS BY PATIENT
export const getOrdersByPatient = async (
  idPatient: number
): Promise<Order[]> => {
  const response = await api.get("/orders", {
    params: {
      select: "*",
      id_patient: `eq.${idPatient}`,
      order: "date_order.desc",
    },
  });

  return response.data;
};

// CREATE ORDER
export const postOrder = async (
  order: Omit<Order, "id_order" | "balance">
): Promise<Order> => {
  const response = await api.post("/orders", order, {
    headers: {
      Prefer: "return=representation",
    },
  });

  return response.data[0];
};

// UPDATE ORDER
export const updateOrder = async (
  id: number,
  order: Partial<Omit<Order, "id_order" | "balance">>
): Promise<Order> => {
  const response = await api.patch("/orders", order, {
    params: {
      id_order: `eq.${id}`,
    },
    headers: {
      Prefer: "return=representation",
    },
  });

  if (!response.data.length) {
    throw new Error("No se pudo actualizar el pedido");
  }

  return response.data[0];
};

// DELETE ORDER
export const deleteOrder = async (
  id: number
): Promise<void> => {
  await api.delete("/orders", {
    params: {
      id_order: `eq.${id}`,
    },
  });
};
