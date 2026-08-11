import {
  obtenerTipoVivienda,
  obtenerHabitacionesPlantilla,
  obtenerSectoresPorHabitacion,
  obtenerMaterialesPorSector,
} from "../repositories/plantillaRepository.js";
import {
  obtenerHabitacionPorId,
  obtenerSectoresDisponibles,
  obtenerSectorPorRelacion,
} from "../repositories/habitacionRepository.js";

export default class CotizacionCreator {
  async crearDesdePlantilla(idTipoVivienda, usuarioId) {
    const tipo = await obtenerTipoVivienda(idTipoVivienda);

    if (!tipo) {
      const error = new Error("El tipo de vivienda no existe.");
      error.status = 404;
      throw error;
    }

    const habitacionesBase =
      await obtenerHabitacionesPlantilla(idTipoVivienda);

    const habitaciones = [];

    for (const habitacionBase of habitacionesBase) {
      for (
        let numeroInstancia = 1;
        numeroInstancia <= habitacionBase.cantidad;
        numeroInstancia++
      ) {
        const habitacion = await this.crearHabitacion(
          habitacionBase.id_habitacion,
          usuarioId
        );

        habitaciones.push({
          ...habitacion,
          numero_instancia: numeroInstancia,
          nombre_instancia:
            habitacionBase.cantidad > 1
              ? `${habitacion.nombre} #${numeroInstancia}`
              : habitacion.nombre,
          id_cotizacion_habitacion:
            `${habitacion.id_habitacion}-${numeroInstancia}`,
        });
      }
    }

    return {
      id_tipo_vivienda: tipo.id_tipo_vivienda,
      tipo_vivienda: tipo.nombre,
      habitaciones,
    };
  }

  async crearHabitacion(idHabitacion, usuarioId) {
    const habitacion =
      await obtenerHabitacionPorId(idHabitacion);

    if (!habitacion) {
      const error = new Error("La habitación no existe.");
      error.status = 404;
      throw error;
    }

    const sectoresBase =
      await obtenerSectoresDisponibles(idHabitacion);

    const sectores = [];

    for (const sectorBase of sectoresBase) {
      sectores.push(
        await this.crearSector(
          sectorBase.id_habitacion_sector,
          usuarioId
        )
      );
    }

    return {
      id_habitacion: habitacion.id_habitacion,
      nombre: habitacion.nombre,
      sectores,
    };
  }

  async crearSector(idHabitacionSector, usuarioId) {
    const sector =
      await obtenerSectorPorRelacion(idHabitacionSector);

    if (!sector) {
      const error = new Error(
        "El sector seleccionado no existe para esa habitación."
      );
      error.status = 404;
      throw error;
    }

    const materiales =
      await obtenerMaterialesPorSector(
        sector.id_habitacion_sector,
        usuarioId
      );

    return {
      id_habitacion_sector:
        sector.id_habitacion_sector,
      id_sector: sector.id_sector,
      nombre: sector.nombre,
      materiales,
    };
  }
}
