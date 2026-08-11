import { apiFetch } from "./api";

export const listarTiposVivienda = () =>
  apiFetch("/tipos-vivienda");
