// backend/src/routes/favoriteRoutes.js
import express from "express";
import { addFavorite, removeFavorite, getFavoritesByUser } from "../controllers/favoriteController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

// Adicionar favorito
router.post("/", authenticate, addFavorite);

// Remover favorito
router.delete("/:id", authenticate, removeFavorite);

// Listar favoritos do usuário
router.get("/", authenticate, getFavoritesByUser);

export default router;
