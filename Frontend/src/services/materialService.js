import { apiFetch } from "./api";

export const listarMateriales = (usuarioId) =>
  apiFetch(`/materiales?usuarioId=${usuarioId}`);

export const actualizarPrecioMaterial = (
  materialId,
  usuarioId,
  precioPersonalizado
) =>
  apiFetch(`/materiales/${materialId}/precio`, {
    method: "PUT",
    body: JSON.stringify({
      id_usuario: usuarioId,
      precio_personalizado: Number(precioPersonalizado),
    }),
  });
