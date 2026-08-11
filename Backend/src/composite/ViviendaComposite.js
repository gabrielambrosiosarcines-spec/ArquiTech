import CotizacionComponent from "./CotizacionComponent.js";

export default class ViviendaComposite extends CotizacionComponent {
  constructor(estructura) {
    super();
    this.estructura = estructura;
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
