import { Router } from "express";
import {
  getHabitaciones,
  getSectoresHabitacion,
  getHabitacionEstructura,
  getSectorEstructura,
} from "../controllers/habitacionController.js";

const router = Router();

router.get("/", getHabitaciones);
router.get("/:id/sectores", getSectoresHabitacion);
router.get("/:id/estructura", getHabitacionEstructura);
router.get("/sectores/:id/estructura", getSectorEstructura);

export default router;
