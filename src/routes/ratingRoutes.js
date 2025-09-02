// backend/src/routes/ratingRoutes.js
import express from "express";
import { addRating, getRatings } from "../controllers/ratingController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

// Adicionar avaliação (usuário logado)
router.post("/", authenticate, addRating);

// Listar todas avaliações
router.get("/", getRatings);

export default router;