import MaterialComponent from "./MaterialComponent.js";
import SectorComposite from "./SectorComposite.js";
import HabitacionComposite from "./HabitacionComposite.js";
import ViviendaComposite from "./ViviendaComposite.js";

export const crearCompositeDesdeEstructura = (estructura) => {
  const vivienda = new ViviendaComposite(estructura);

  for (const habitacion of estructura?.habitaciones || []) {
    const habitacionComposite =
      new HabitacionComposite(habitacion);

    for (const sector of habitacion.sectores || []) {
      const sectorComposite = new SectorComposite(sector);

      for (const material of sector.materiales || []) {
        sectorComposite.agregar(
          new MaterialComponent(material)
        );
      }

      habitacionComposite.agregar(sectorComposite);
    }

    vivienda.agregar(habitacionComposite);
  }

  return vivienda;
};
