export { supabase } from "./supabase";
export { api } from "./api";
export {
  getPatients,
  deletePatient,
  getIdPatient,
  postPatient,
  updatePatient,
} from "./patientService";

export {
  deleteHistory,
  getHistories,
  getHistoriesByPatient,
  getHistoryById,
  postHistory,
  updateHistory,
} from "./historyService";

export {
  deleteOrder,
  getOrderById,
  getOrders,
  getOrdersByPatient,
  postOrder,
  updateOrder,
} from "./orderService";

export { getStates } from "./stateService";
