import { Router } from "express";
import {
  getCotizaciones,
  postCotizacion,
  postActualizarCotizaciones,
} from "../controllers/cotizacionController.js";

const router = Router();

router.get("/", getCotizaciones);
router.post("/", postCotizacion);
router.post(
  "/actualizar",
  postActualizarCotizaciones
);

export default router;
