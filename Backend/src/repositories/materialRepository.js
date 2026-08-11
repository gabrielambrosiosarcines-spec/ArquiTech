import pool from "../config/db.js";

export const obtenerMateriales = async (usuarioId) => {
  const [rows] = await pool.query(
    `SELECT
       m.id_material,
       m.nombre,
       c.nombre AS categoria,
       u.abreviatura AS unidad,
       m.precio_base,
       mu.precio_personalizado,
       COALESCE(mu.precio_personalizado, m.precio_base) AS precio_aplicado,
       CASE WHEN mu.precio_personalizado IS NULL THEN 0 ELSE 1 END AS es_personalizado
     FROM material m
     INNER JOIN categoria_material c
       ON c.id_categoria = m.id_categoria
     INNER JOIN unidad_medida u
       ON u.id_unidad = m.id_unidad
     LEFT JOIN material_usuario mu
       ON mu.id_material = m.id_material
      AND mu.id_usuario = ?
     ORDER BY m.nombre`,
    [usuarioId]
  );

  return rows;
};

export const guardarPrecioPersonalizado = async (
  usuarioId,
  materialId,
  precio
) => {
  await pool.query(
    `INSERT INTO material_usuario
       (id_usuario, id_material, precio_personalizado)
     VALUES (?, ?, ?)
     ON DUPLICATE KEY UPDATE
       precio_personalizado = VALUES(precio_personalizado)`,
    [usuarioId, materialId, precio]
  );
};

export const obtenerMaterialPorId = async (
  usuarioId,
  materialId
) => {
  const [rows] = await pool.query(
    `SELECT
       m.id_material,
       m.nombre,
       c.nombre AS categoria,
       u.abreviatura AS unidad,
       m.precio_base,
       mu.precio_personalizado,
       COALESCE(mu.precio_personalizado, m.precio_base) AS precio_aplicado,
       CASE WHEN mu.precio_personalizado IS NULL THEN 0 ELSE 1 END AS es_personalizado
     FROM material m
     INNER JOIN categoria_material c
       ON c.id_categoria = m.id_categoria
     INNER JOIN unidad_medida u
       ON u.id_unidad = m.id_unidad
     LEFT JOIN material_usuario mu
       ON mu.id_material = m.id_material
      AND mu.id_usuario = ?
     WHERE m.id_material = ?`,
    [usuarioId, materialId]
  );

  return rows[0];
};
