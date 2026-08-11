import {
  obtenerMateriales,
  guardarPrecioPersonalizado,
  obtenerMaterialPorId,
} from "../repositories/materialRepository.js";
import precioSubject from "../observer/precioSubject.js";

export const listarMateriales = async (usuarioId) => {
  return obtenerMateriales(usuarioId);
};

export const cambiarPrecioPersonalizado = async ({
  usuarioId,
  materialId,
  precio,
}) => {
  if (Number(precio) < 0) {
    const error = new Error(
      "El precio no puede ser negativo."
    );
    error.status = 400;
    throw error;
  }

  await guardarPrecioPersonalizado(
    usuarioId,
    materialId,
    Number(precio)
  );

  await precioSubject.notificar({
    tipo: "PRECIO_MATERIAL_MODIFICADO",
    usuarioId,
    materialId,
  });

  return obtenerMaterialPorId(
    usuarioId,
    materialId
  );
};
