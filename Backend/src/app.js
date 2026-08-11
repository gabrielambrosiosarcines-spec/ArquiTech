import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import pool from "./config/db.js";

import authRoutes from "./routes/authRoutes.js";
import tipoViviendaRoutes from "./routes/tipoViviendaRoutes.js";
import plantillaRoutes from "./routes/plantillaRoutes.js";
import materialRoutes from "./routes/materialRoutes.js";
import cotizacionRoutes from "./routes/cotizacionRoutes.js";
import habitacionRoutes from "./routes/habitacionRoutes.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/prueba", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT 1 AS conexion"
    );

    res.json({
      mensaje: "Conexión correcta con MySQL",
      resultado: rows,
    });
  } catch (error) {
    res.status(500).json({
      mensaje: "Error conectando con MySQL",
      error: error.message,
    });
  }
});

app.use("/api/auth", authRoutes);
app.use(
  "/api/tipos-vivienda",
  tipoViviendaRoutes
);
app.use("/api/plantillas", plantillaRoutes);
app.use("/api/materiales", materialRoutes);
app.use("/api/habitaciones", habitacionRoutes);
app.use(
  "/api/cotizaciones",
  cotizacionRoutes
);

app.use((error, req, res, next) => {
  console.error(error);

  res.status(error.status || 500).json({
    mensaje:
      error.message ||
      "Error interno del servidor.",
  });
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(
    `Servidor ejecutándose en http://localhost:${PORT}`
  );
});
