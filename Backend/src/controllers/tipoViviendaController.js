import { listarTiposVivienda } from "../services/tipoViviendaService.js";

export const getTiposVivienda = async (
  req,
  res,
  next
) => {
  try {
    res.json(await listarTiposVivienda());
  } catch (error) {
    next(error);
  }
};
