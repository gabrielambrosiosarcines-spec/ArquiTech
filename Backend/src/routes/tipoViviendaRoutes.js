import { Router } from "express";
import { getTiposVivienda } from "../controllers/tipoViviendaController.js";

const router = Router();
router.get("/", getTiposVivienda);

export default router;
