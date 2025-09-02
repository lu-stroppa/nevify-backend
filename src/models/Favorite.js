import { sequelize } from "../config/db.js";
import { DataTypes } from "sequelize";
import { User } from "./User.js";
import { Movie } from "./Movie.js";

export const Favorite = sequelize.define(
  "Favorite",
  {
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: User, key: "id" },
      field: "user_id",
    },
    movieId: {
      type: DataTypes.INTEGER,
      allowNull: false,
      references: { model: Movie, key: "id" },
      field: "movie_id",
    },
  },
  {
    tableName: "favorites",
  }
);

// Relacionamentos
User.hasMany(Favorite, { foreignKey: "userId" });
Favorite.belongsTo(User, { foreignKey: "userId" });

Movie.hasMany(Favorite, { foreignKey: "movieId" });
Favorite.belongsTo(Movie, { foreignKey: "movieId" });