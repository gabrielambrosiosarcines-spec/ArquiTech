import CotizacionComponent from "./CotizacionComponent.js";

export default class HabitacionComposite extends CotizacionComponent {
  constructor(habitacion) {
    super();
    this.habitacion = habitacion;
    this.componentes = [];
  }

  agregar(componente) {
    this.componentes.push(componente);
  }

  calcularCosto() {
    return this.componentes.reduce(
      (total, componente) => total + componente.calcularCosto(),
      0
    );
  }
}
