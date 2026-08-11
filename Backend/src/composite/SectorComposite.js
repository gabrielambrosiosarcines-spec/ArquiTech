import CotizacionComponent from "./CotizacionComponent.js";

export default class SectorComposite extends CotizacionComponent {
  constructor(sector) {
    super();
    this.sector = sector;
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
