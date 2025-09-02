import express from "express";
import { getMovies, searchMovies, getNowPlayingMovies, getUpcomingMovies } from "../controllers/movieController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

// =========================
// Rota de pesquisa de filmes
// =========================
router.get("/search", authenticate, searchMovies);

// =========================
// Rota de filmes em cartaz (Now Playing)
// =========================
router.get("/nowplaying", authenticate, getNowPlayingMovies);

// =========================
// Rota de filmes que vão lançar
// =========================
router.get("/upcoming", authenticate, getUpcomingMovies);

// =========================
// Rotas de filmes populares ou top rated
// =========================
router.get("/:type", authenticate, getMovies);

export default router;