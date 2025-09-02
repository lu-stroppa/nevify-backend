// backend/src/models/Rating.js
import { sequelize } from "../config/db.js";
import { DataTypes } from "sequelize";
import { User } from "./User.js";
import { Movie } from "./Movie.js";

export const Rating = sequelize.define("Rating", {
  score: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  comment: {
    type: DataTypes.TEXT,
  },
});

// Relacionamentos
User.hasMany(Rating, { foreignKey: "userId" });
Rating.belongsTo(User, { foreignKey: "userId" });

Movie.hasMany(Rating, { foreignKey: "movieId" });
Rating.belongsTo(Movie, { foreignKey: "movieId" });
