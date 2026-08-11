import { apiFetch } from "./api";

export const listarCotizaciones = (usuarioId) =>
  apiFetch(`/cotizaciones?usuarioId=${usuarioId}`);

export const crearCotizacion = (datos) =>
  apiFetch("/cotizaciones", {
    method: "POST",
    body: JSON.stringify(datos),
  });

export const actualizarCotizaciones = (usuarioId) =>
  apiFetch("/cotizaciones/actualizar", {
    method: "POST",
    body: JSON.stringify({ id_usuario: usuarioId }),
  });
