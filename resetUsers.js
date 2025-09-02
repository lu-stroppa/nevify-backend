// resetUsers.js
import { sequelize } from "./src/config/db.js";
import { User } from "./src/models/User.js";

async function resetUsers() {
  try {
    await sequelize.authenticate();
    console.log("✅ Conectado ao banco com sucesso!");

    // Deleta todos os usuários
    const deleted = await User.destroy({ where: {} });
    console.log(`🗑️ ${deleted} usuário(s) deletado(s)`);

    await sequelize.close();
    console.log("🔒 Conexão encerrada");
  } catch (error) {
    console.error("❌ Erro ao resetar usuários:", error);
  }
}

resetUsers();