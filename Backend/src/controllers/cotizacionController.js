import CotizacionFacade from "../facades/CotizacionFacade.js";

const cotizacionFacade = new CotizacionFacade();

export const getCotizaciones = async (
  req,
  res,
  next
) => {
  try {
    const usuarioId = Number(
      req.query.usuarioId
    );

    if (!usuarioId) {
      return res.status(400).json({
        mensaje: "Falta usuarioId.",
      });
    }

    res.json(
      await cotizacionFacade.listar(usuarioId)
    );
  } catch (error) {
    next(error);
  }
};

export const postCotizacion = async (
  req,
  res,
  next
) => {
  try {
    const resultado =
      await cotizacionFacade.crear(req.body);

    res.status(201).json(resultado);
  } catch (error) {
    next(error);
  }
};

export const postActualizarCotizaciones =
  async (req, res, next) => {
    try {
      const usuarioId = Number(
        req.body.id_usuario
      );

      if (!usuarioId) {
        return res.status(400).json({
          mensaje: "Falta id_usuario.",
        });
      }

      const actualizadas =
        await cotizacionFacade.actualizar(
          usuarioId
        );

      res.json({
        mensaje: "Cotizaciones actualizadas.",
        actualizadas,
      });
    } catch (error) {
      next(error);
    }
  };
