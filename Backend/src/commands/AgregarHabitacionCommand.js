export default class AgregarHabitacionCommand {
  constructor(creator, idHabitacion, usuarioId) {
    this.creator = creator;
    this.idHabitacion = idHabitacion;
    this.usuarioId = usuarioId;
  }

  async ejecutar() {
    return this.creator.crearHabitacion(
      this.idHabitacion,
      this.usuarioId
    );
  }
}
