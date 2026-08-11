import pool from "../config/db.js";

export const obtenerTipoVivienda = async (idTipoVivienda) => {
  const [rows] = await pool.query(
    `SELECT id_tipo_vivienda, nombre
     FROM tipo_vivienda
     WHERE id_tipo_vivienda = ?`,
    [idTipoVivienda]
  );

  return rows[0];
};

export const obtenerHabitacionesPlantilla = async (
  idTipoVivienda
) => {
  const [rows] = await pool.query(
    `SELECT
       tvh.id_tipo_viv_hab,
       h.id_habitacion,
       h.nombre,
       tvh.cantidad
     FROM tipo_vivienda_habitacion tvh
     INNER JOIN habitacion h
       ON h.id_habitacion = tvh.id_habitacion
     WHERE tvh.id_tipo_vivienda = ?
     ORDER BY tvh.id_tipo_viv_hab`,
    [idTipoVivienda]
  );

  return rows;
};

export const obtenerSectoresPorHabitacion = async (
  idHabitacion
) => {
  const [rows] = await pool.query(
    `SELECT
       hs.id_habitacion_sector,
       s.id_sector,
       s.nombre
     FROM habitacion_sector hs
     INNER JOIN sector s
       ON s.id_sector = hs.id_sector
     WHERE hs.id_habitacion = ?
     ORDER BY hs.id_habitacion_sector`,
    [idHabitacion]
  );

  return rows;
};

export const obtenerMaterialesPorSector = async (
  idHabitacionSector,
  usuarioId
) => {
  const [rows] = await pool.query(
    `SELECT
       m.id_material,
       m.nombre,
       hsm.cantidad,
       m.precio_base,
       mu.precio_personalizado,
       COALESCE(mu.precio_personalizado, m.precio_base) AS precio_aplicado
     FROM habitacion_sector_material hsm
     INNER JOIN material m
       ON m.id_material = hsm.id_material
     LEFT JOIN material_usuario mu
       ON mu.id_material = m.id_material
      AND mu.id_usuario = ?
     WHERE hsm.id_habitacion_sector = ?
     ORDER BY hsm.id_habitacion_sector_material`,
    [usuarioId, idHabitacionSector]
  );

  return rows;
};
