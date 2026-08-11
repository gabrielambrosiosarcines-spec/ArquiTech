import { apiFetch } from "./api";

export const obtenerPlantilla = (tipoViviendaId, usuarioId) =>
  apiFetch(
    `/plantillas/${tipoViviendaId}?usuarioId=${usuarioId}`
  );
