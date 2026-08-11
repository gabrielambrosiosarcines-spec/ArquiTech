import CotizacionComponent from "./CotizacionComponent.js";

export default class MaterialComponent extends CotizacionComponent {
  constructor(material) {
    super();
    this.material = material;
  }

  calcularCosto() {
    return (
      Number(this.material.cantidad || 0) *
      Number(this.material.precio_aplicado || 0)
    );
  }
}
