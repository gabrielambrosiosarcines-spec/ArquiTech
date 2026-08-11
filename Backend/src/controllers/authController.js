import {
  registrarUsuario,
  autenticarUsuario,
} from "../services/authService.js";

export const registro = async (req, res, next) => {
  try {
    const usuario = await registrarUsuario(
      req.body
    );

    res.status(201).json({ usuario });
  } catch (error) {
    next(error);
  }
};

export const login = async (req, res, next) => {
  try {
    const usuario = await autenticarUsuario(
      req.body
    );

    res.json({ usuario });
  } catch (error) {
    next(error);
  }
};
