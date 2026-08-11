import {
  obtenerHabitaciones,
  obtenerSectoresDisponibles,
} from "../repositories/habitacionRepository.js";
import CotizacionCreator from "../creators/CotizacionCreator.js";

const creator = new CotizacionCreator();

export const listarHabitaciones = async () => {
  return obtenerHabitaciones();
};

export const listarSectoresHabitacion = async (
  idHabitacion
) => {
  return obtenerSectoresDisponibles(idHabitacion);
};

export const construirHabitacion = async (
  idHabitacion,
  usuarioId
) => {
  return creator.crearHabitacion(
    idHabitacion,
    usuarioId
  );
};

export const construirSector = async (
  idHabitacionSector,
  usuarioId
) => {
  return creator.crearSector(
    idHabitacionSector,
    usuarioId
  );
};
