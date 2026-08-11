import {
  listarMateriales,
  cambiarPrecioPersonalizado,
} from "../services/materialService.js";
import CommandInvoker from "../commands/CommandInvoker.js";
import ModificarPrecioCommand from "../commands/ModificarPrecioCommand.js";

const invoker = new CommandInvoker();

export const getMateriales = async (
  req,
  res,
  next
) => {
  try {
    const usuarioId = Number(
      req.query.usuarioId
    );

    if (!usuarioId) {
      return res.status(400).json({
        mensaje: "Falta usuarioId.",
      });
    }

    res.json(
      await listarMateriales(usuarioId)
    );
  } catch (error) {
    next(error);
  }
};

export const putPrecioMaterial = async (
  req,
  res,
  next
) => {
  try {
    const materialId = Number(req.params.id);
    const {
      id_usuario,
      precio_personalizado,
    } = req.body;

    const command =
      new ModificarPrecioCommand(
        cambiarPrecioPersonalizado,
        {
          usuarioId: Number(id_usuario),
          materialId,
          precio: precio_personalizado,
        }
      );

    const material =
      await invoker.ejecutar(command);

    res.json(material);
  } catch (error) {
    next(error);
  }
};
