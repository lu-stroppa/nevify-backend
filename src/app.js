// backend/src/app.js
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import authRoutes from "./routes/authRoutes.js";
import movieRoutes from "./routes/movieRoutes.js";
import favoriteRoutes from "./routes/favoriteRoutes.js";
import ratingRoutes from "./routes/ratingRoutes.js";
import { sequelize } from "./config/db.js";
import { initModels } from "./models/index.js";

dotenv.config();

const app = express();

// Middlewares
const FRONTEND_URL = process.env.FRONTEND_URL || "http://localhost:3000";
app.use(cors({
  origin: FRONTEND_URL,
  credentials: true,
}));
app.use(express.json());

// Rotas
app.use("/api", authRoutes);
app.use("/api/movies", movieRoutes);
app.use("/api/favorites", favoriteRoutes);
app.use("/api/ratings", ratingRoutes);

// Rota raiz
app.get("/", (req, res) => {
  res.send("✅ Backend Nevify rodando com Express + PostgreSQL!");
});

// Inicialização
const PORT = process.env.PORT || 5000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log("✅ Conexão com PostgreSQL estabelecida com sucesso!");

    await initModels();

    // Sincronizar tabelas automaticamente
    await sequelize.sync({ alter: true });

    app.listen(PORT, () => console.log(`🚀 Servidor rodando na porta ${PORT}`));
  } catch (err) {
    console.error("❌ Erro ao conectar ou sincronizar o banco:", err.message);
  }
})();
