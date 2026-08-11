import pool from "../config/db.js";

export const obtenerTiposVivienda = async () => {
  const [rows] = await pool.query(`
    SELECT id_tipo_vivienda, nombre
    FROM tipo_vivienda
    ORDER BY id_tipo_vivienda
  `);

  return rows;
};
