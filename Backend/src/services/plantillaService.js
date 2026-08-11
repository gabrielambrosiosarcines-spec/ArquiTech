import CotizacionCreator from "../creators/CotizacionCreator.js";

const creator = new CotizacionCreator();

export const construirPlantilla = async (
  idTipoVivienda,
  usuarioId
) => {
  return creator.crearDesdePlantilla(
    idTipoVivienda,
    usuarioId
  );
};
