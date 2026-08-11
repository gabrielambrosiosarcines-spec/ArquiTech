export default class CrearCotizacionCommand {
  constructor(accion, datos) {
    this.accion = accion;
    this.datos = datos;
  }

  async ejecutar() {
    return this.accion(this.datos);
  }
}
