import {
  marcarDesactualizadasPorMaterial,
} from "../repositories/cotizacionRepository.js";

export default class CotizacionEstadoObserver {
  async actualizar(evento) {
    if (evento.tipo !== "PRECIO_MATERIAL_MODIFICADO") {
      return;
    }

    await marcarDesactualizadasPorMaterial(
      evento.usuarioId,
      evento.materialId
    );
  }
}
