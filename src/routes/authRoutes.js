import express from "express";
import { registerUser, loginUser } from "../controllers/authController.js";
import { changeUsername, changePassword, deleteUser, clearFavorites } from "../controllers/authController.js";
import { authenticate } from "../middleware/authMiddleware.js";

const router = express.Router();

// Rotas existentes
router.post("/register", registerUser);
router.post("/login", loginUser);

// Novas rotas da aba de configurações
router.patch("/user/username", authenticate, changeUsername);
router.patch("/user/password", authenticate, changePassword);
router.delete("/user/favorites", authenticate, clearFavorites);
router.delete("/user", authenticate, deleteUser);

export default router;