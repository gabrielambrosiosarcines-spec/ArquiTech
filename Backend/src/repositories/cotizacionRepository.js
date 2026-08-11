import pool from "../config/db.js";

export const listarPorUsuario = async (usuarioId) => {
  const [rows] = await pool.query(
    `SELECT
       c.id_cotizacion,
       c.nombre_proyecto,
       c.costo_total,
       c.estado,
       tv.nombre AS tipo_vivienda
     FROM cotizacion c
     INNER JOIN tipo_vivienda tv
       ON tv.id_tipo_vivienda = c.id_tipo_vivienda
     WHERE c.id_usuario = ?
     ORDER BY c.id_cotizacion DESC`,
    [usuarioId]
  );

  return rows;
};

export const guardarCotizacionCompleta = async ({
  id_usuario,
  id_tipo_vivienda,
  nombre_proyecto,
  costo_total,
  estructura,
}) => {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [resultadoCotizacion] = await connection.query(
      `INSERT INTO cotizacion
         (id_usuario, id_tipo_vivienda, nombre_proyecto, costo_total, estado)
       VALUES (?, ?, ?, ?, 'Actualizado')`,
      [id_usuario, id_tipo_vivienda, nombre_proyecto, costo_total]
    );

    const idCotizacion = resultadoCotizacion.insertId;

    for (const habitacion of estructura.habitaciones) {
      const [resultadoHabitacion] = await connection.query(
        `INSERT INTO cotizacion_habitacion
           (id_cotizacion, id_habitacion, numero_instancia, activo)
         VALUES (?, ?, ?, 1)`,
        [
          idCotizacion,
          habitacion.id_habitacion,
          habitacion.numero_instancia,
        ]
      );

      const idCotizacionHabitacion = resultadoHabitacion.insertId;

      for (const sector of habitacion.sectores) {
        await connection.query(
          `INSERT INTO cotizacion_sector
             (id_cotizacion_habitacion, id_habitacion_sector, activo)
           VALUES (?, ?, 1)`,
          [idCotizacionHabitacion, sector.id_habitacion_sector]
        );
      }
    }

    await connection.commit();
    return idCotizacion;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

export const recalcularCotizacionesUsuario = async (usuarioId) => {
  const connection = await pool.getConnection();

  try {
    await connection.beginTransaction();

    const [cotizaciones] = await connection.query(
      `SELECT id_cotizacion
       FROM cotizacion
       WHERE id_usuario = ?`,
      [usuarioId]
    );

    for (const cotizacion of cotizaciones) {
      const [rows] = await connection.query(
        `SELECT COALESCE(SUM(
           hsm.cantidad * COALESCE(mu.precio_personalizado, m.precio_base)
         ), 0) AS nuevo_total
         FROM cotizacion_habitacion ch
         INNER JOIN cotizacion_sector cs
           ON cs.id_cotizacion_habitacion = ch.id_cotizacion_habitacion
         INNER JOIN habitacion_sector_material hsm
           ON hsm.id_habitacion_sector = cs.id_habitacion_sector
         INNER JOIN material m
           ON m.id_material = hsm.id_material
         LEFT JOIN material_usuario mu
           ON mu.id_material = m.id_material
          AND mu.id_usuario = ?
         WHERE ch.id_cotizacion = ?
           AND ch.activo = 1
           AND cs.activo = 1`,
        [usuarioId, cotizacion.id_cotizacion]
      );

      const nuevoTotal = Number(rows[0].nuevo_total || 0);

      await connection.query(
        `UPDATE cotizacion
         SET costo_total = ?, estado = 'Actualizado'
         WHERE id_cotizacion = ?
           AND id_usuario = ?`,
        [nuevoTotal, cotizacion.id_cotizacion, usuarioId]
      );
    }

    await connection.commit();
    return cotizaciones.length;
  } catch (error) {
    await connection.rollback();
    throw error;
  } finally {
    connection.release();
  }
};

export const marcarDesactualizadasPorMaterial = async (
  usuarioId,
  materialId
) => {
  const [resultado] = await pool.query(
    `UPDATE cotizacion c
     SET c.estado = 'Desactualizado'
     WHERE c.id_usuario = ?
       AND EXISTS (
         SELECT 1
         FROM cotizacion_habitacion ch
         INNER JOIN cotizacion_sector cs
           ON cs.id_cotizacion_habitacion = ch.id_cotizacion_habitacion
         INNER JOIN habitacion_sector_material hsm
           ON hsm.id_habitacion_sector = cs.id_habitacion_sector
         WHERE ch.id_cotizacion = c.id_cotizacion
           AND hsm.id_material = ?
           AND ch.activo = 1
           AND cs.activo = 1
       )`,
    [usuarioId, materialId]
  );

  return resultado.affectedRows;
};
