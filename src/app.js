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

dotenv.config(); // usado só para dev local

const app = express();

// Middlewares
app.use(cors());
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

// Porta do Railway ou fallback para local
const PORT = process.env.PORT || 5000;

(async () => {
  try {
    // Conectar ao banco
    await sequelize.authenticate();
    console.log("✅ Conexão com PostgreSQL estabelecida com sucesso!");

    // Inicializar models e relacionamentos
    await initModels();

    // Iniciar servidor
    app.listen(PORT, () =>
      console.log(`🚀 Servidor rodando na porta ${PORT}`)
    );
  } catch (err) {
    console.error(
      "❌ Erro ao conectar ou sincronizar o banco:",
      err.message
    );
    process.exit(1); // força a aplicação a parar se não conectar ao banco
  }
})();
