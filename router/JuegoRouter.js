import { Router } from "express";
import {
  getJuegos,
  getJuegoById,
  createJuego,
  updateJuego,
  deleteJuego,
} from "../controller/JuegoController.js";

const router = Router();

router.get("/juegos", getJuegos);
router.get("/juegos/:id", getJuegoById);
router.post("/juegos", createJuego);
router.put("/juegos/:id", updateJuego);
router.delete("/juegos/:id", deleteJuego);

export const juegoRoutes = router;