export default class ActualizarCotizacionesCommand {
  constructor(accion, usuarioId) {
    this.accion = accion;
    this.usuarioId = usuarioId;
  }

  async ejecutar() {
    return this.accion(this.usuarioId);
  }
}
