export default class AgregarSectorCommand {
  constructor(creator, idHabitacionSector, usuarioId) {
    this.creator = creator;
    this.idHabitacionSector = idHabitacionSector;
    this.usuarioId = usuarioId;
  }

  async ejecutar() {
    return this.creator.crearSector(
      this.idHabitacionSector,
      this.usuarioId
    );
  }
}
