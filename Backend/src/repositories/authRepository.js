import pool from "../config/db.js";

export const buscarUsuarioPorCorreo = async (correo) => {
  const [rows] = await pool.query(
    "SELECT * FROM usuario WHERE correo = ?",
    [correo]
  );

  return rows[0];
};

export const crearUsuario = async (
  usuario,
  correo,
  contrasenaHash
) => {
  const [resultado] = await pool.query(
    `INSERT INTO usuario (usuario, correo, contrasena)
     VALUES (?, ?, ?)`,
    [usuario, correo, contrasenaHash]
  );

  return resultado.insertId;
};

export const buscarUsuarioPorId = async (idUsuario) => {
  const [rows] = await pool.query(
    `SELECT id_usuario, usuario, correo
     FROM usuario
     WHERE id_usuario = ?`,
    [idUsuario]
  );

  return rows[0];
};
