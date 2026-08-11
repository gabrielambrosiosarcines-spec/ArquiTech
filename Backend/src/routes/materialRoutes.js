import { Router } from "express";
import {
  getMateriales,
  putPrecioMaterial,
} from "../controllers/materialController.js";

const router = Router();

router.get("/", getMateriales);
router.put("/:id/precio", putPrecioMaterial);

export default router;
