import CommandInvoker from "../commands/CommandInvoker.js";
import CrearCotizacionCommand from "../commands/CrearCotizacionCommand.js";
import ActualizarCotizacionesCommand from "../commands/ActualizarCotizacionesCommand.js";
import CotizacionCreator from "../creators/CotizacionCreator.js";
import {
  crearCotizacion,
  actualizarCotizacionesUsuario,
  listarCotizaciones,
} from "../services/cotizacionService.js";

export default class CotizacionFacade {
  constructor() {
    this.invoker = new CommandInvoker();
    this.creator = new CotizacionCreator();
  }

  async obtenerPlantilla(idTipoVivienda, usuarioId) {
    return this.creator.crearDesdePlantilla(
      idTipoVivienda,
      usuarioId
    );
  }

  async listar(usuarioId) {
    return listarCotizaciones(usuarioId);
  }

  async crear(datos) {
    const command = new CrearCotizacionCommand(
      crearCotizacion,
      datos
    );

    return this.invoker.ejecutar(command);
  }

  async actualizar(usuarioId) {
    const command =
      new ActualizarCotizacionesCommand(
        actualizarCotizacionesUsuario,
        usuarioId
      );

    return this.invoker.ejecutar(command);
  }
}
