import bcrypt from "bcryptjs";
import {
  buscarUsuarioPorCorreo,
  crearUsuario,
  buscarUsuarioPorId,
} from "../repositories/authRepository.js";

export const registrarUsuario = async ({
  usuario,
  correo,
  contrasena,
}) => {
  const existente = await buscarUsuarioPorCorreo(correo);

  if (existente) {
    const error = new Error("Este correo ya está registrado.");
    error.status = 409;
    throw error;
  }

  const hash = await bcrypt.hash(contrasena, 10);
  const idUsuario = await crearUsuario(
    usuario,
    correo,
    hash
  );

  return buscarUsuarioPorId(idUsuario);
};

export const autenticarUsuario = async ({
  correo,
  contrasena,
}) => {
  const usuario = await buscarUsuarioPorCorreo(correo);

  if (!usuario) {
    const error = new Error("Correo o contraseña incorrectos.");
    error.status = 401;
    throw error;
  }

  const coincide = await bcrypt.compare(
    contrasena,
    usuario.contrasena
  );

  if (!coincide) {
    const error = new Error("Correo o contraseña incorrectos.");
    error.status = 401;
    throw error;
  }

  return {
    id_usuario: usuario.id_usuario,
    usuario: usuario.usuario,
    correo: usuario.correo,
  };
};
