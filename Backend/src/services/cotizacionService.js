import {
  listarPorUsuario,
  guardarCotizacionCompleta,
  recalcularCotizacionesUsuario,
} from "../repositories/cotizacionRepository.js";
import {
  crearCompositeDesdeEstructura,
} from "../composite/compositeFactory.js";

export const listarCotizaciones = async (
  usuarioId
) => {
  return listarPorUsuario(usuarioId);
};

export const crearCotizacion = async (datos) => {
  const {
    id_usuario,
    id_tipo_vivienda,
    nombre_proyecto,
    estructura,
  } = datos;

  if (
    !id_usuario ||
    !id_tipo_vivienda ||
    !nombre_proyecto?.trim() ||
    !estructura
  ) {
    const error = new Error(
      "Faltan datos para crear la cotización."
    );
    error.status = 400;
    throw error;
  }

  const viviendaComposite =
    crearCompositeDesdeEstructura(estructura);

  const costoTotal =
    viviendaComposite.calcularCosto();

  const idCotizacion =
    await guardarCotizacionCompleta({
      id_usuario,
      id_tipo_vivienda,
      nombre_proyecto,
      costo_total: costoTotal,
      estructura,
    });

  return {
    id_cotizacion: idCotizacion,
    nombre_proyecto,
    costo_total: costoTotal,
    estado: "Actualizado",
  };
};

export const actualizarCotizacionesUsuario =
  async (usuarioId) => {
    return recalcularCotizacionesUsuario(usuarioId);
  };
