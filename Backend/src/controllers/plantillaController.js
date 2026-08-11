import CotizacionFacade from "../facades/CotizacionFacade.js";

const cotizacionFacade = new CotizacionFacade();

export const getPlantilla = async (
  req,
  res,
  next
) => {
  try {
    const { id } = req.params;
    const { usuarioId } = req.query;

    if (!usuarioId) {
      return res.status(400).json({
        mensaje: "Falta usuarioId.",
      });
    }

    res.json(
      await cotizacionFacade.obtenerPlantilla(
        Number(id),
        Number(usuarioId)
      )
    );
  } catch (error) {
    next(error);
  }
};
