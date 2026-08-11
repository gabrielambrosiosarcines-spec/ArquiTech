import { Router } from "express";
import { getPlantilla } from "../controllers/plantillaController.js";

const router = Router();
router.get("/:id", getPlantilla);

export default router;
