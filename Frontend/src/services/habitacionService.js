import { apiFetch } from "./api";

export const listarHabitaciones = () =>
  apiFetch("/habitaciones");

export const obtenerHabitacionEstructura = (
  habitacionId,
  usuarioId
) =>
  apiFetch(
    `/habitaciones/${habitacionId}/estructura?usuarioId=${usuarioId}`
  );

export const listarSectoresHabitacion = (habitacionId) =>
  apiFetch(`/habitaciones/${habitacionId}/sectores`);

export const obtenerSectorEstructura = (
  habitacionSectorId,
  usuarioId
) =>
  apiFetch(
    `/habitaciones/sectores/${habitacionSectorId}/estructura?usuarioId=${usuarioId}`
  );
