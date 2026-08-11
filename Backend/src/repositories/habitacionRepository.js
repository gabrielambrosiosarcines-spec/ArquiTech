import pool from "../config/db.js";

export const obtenerHabitaciones = async () => {
  const [rows] = await pool.query(`
    SELECT id_habitacion, nombre
    FROM habitacion
    ORDER BY nombre
  `);

  return rows;
};

export const obtenerSectoresDisponibles = async (idHabitacion) => {
  const [rows] = await pool.query(
    `SELECT
       hs.id_habitacion_sector,
       s.id_sector,
       s.nombre
     FROM habitacion_sector hs
     INNER JOIN sector s
       ON s.id_sector = hs.id_sector
     WHERE hs.id_habitacion = ?
     ORDER BY s.nombre`,
    [idHabitacion]
  );

  return rows;
};

export const obtenerHabitacionPorId = async (idHabitacion) => {
  const [rows] = await pool.query(
    `SELECT id_habitacion, nombre
     FROM habitacion
     WHERE id_habitacion = ?`,
    [idHabitacion]
  );

  return rows[0];
};

export const obtenerSectorPorRelacion = async (idHabitacionSector) => {
  const [rows] = await pool.query(
    `SELECT
       hs.id_habitacion_sector,
       hs.id_habitacion,
       s.id_sector,
       s.nombre
     FROM habitacion_sector hs
     INNER JOIN sector s
       ON s.id_sector = hs.id_sector
     WHERE hs.id_habitacion_sector = ?`,
    [idHabitacionSector]
  );

  return rows[0];
};
