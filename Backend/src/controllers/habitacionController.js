import {
  listarHabitaciones,
  listarSectoresHabitacion,
} from "../services/habitacionService.js";
import CotizacionCreator from "../creators/CotizacionCreator.js";
import CommandInvoker from "../commands/CommandInvoker.js";
import AgregarHabitacionCommand from "../commands/AgregarHabitacionCommand.js";
import AgregarSectorCommand from "../commands/AgregarSectorCommand.js";

const creator = new CotizacionCreator();
const invoker = new CommandInvoker();

export const getHabitaciones = async (
  req,
  res,
  next
) => {
  try {
    res.json(await listarHabitaciones());
  } catch (error) {
    next(error);
  }
};

export const getSectoresHabitacion = async (
  req,
  res,
  next
) => {
  try {
    res.json(
      await listarSectoresHabitacion(
        Number(req.params.id)
      )
    );
  } catch (error) {
    next(error);
  }
};

export const getHabitacionEstructura = async (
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

    const command =
      new AgregarHabitacionCommand(
        creator,
        Number(req.params.id),
        usuarioId
      );

    res.json(
      await invoker.ejecutar(command)
    );
  } catch (error) {
    next(error);
  }
};

export const getSectorEstructura = async (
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

    const command = new AgregarSectorCommand(
      creator,
      Number(req.params.id),
      usuarioId
    );

    res.json(
      await invoker.ejecutar(command)
    );
  } catch (error) {
    next(error);
  }
};
