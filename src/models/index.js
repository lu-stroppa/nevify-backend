// backend/src/models/index.js
import { sequelize } from "../config/db.js";
import { User } from "./User.js";
import { Movie } from "./Movie.js";
import { Favorite } from "./Favorite.js";
import { Rating } from "./Rating.js";

// Função para inicializar models e relacionamentos
export const initModels = async () => {
  try {
    // Sincronizar tabelas sem perder dados
    await sequelize.sync({ alter: true });
    console.log("✅ Banco sincronizado com sucesso!");
  } catch (err) {
    console.error("❌ Erro ao sincronizar o banco:", err.message);
  }
};

// Exportar todos os models
export { User, Movie, Favorite, Rating };
