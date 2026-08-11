import { obtenerTiposVivienda } from "../repositories/tipoViviendaRepository.js";

export const listarTiposVivienda = async () => {
  return obtenerTiposVivienda();
};
