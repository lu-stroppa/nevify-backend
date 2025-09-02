// backend/src/models/Movie.js
import { sequelize } from "../config/db.js";
import { DataTypes } from "sequelize";

export const Movie = sequelize.define("Movie", {
  tmdbId: {
    type: DataTypes.INTEGER,
    allowNull: false,
    unique: true,
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false, // título obrigatório
    defaultValue: "Título não informado" // valor padrão caso venha nulo
  },
  posterPath: {
    type: DataTypes.STRING,
    allowNull: true,
  },
  overview: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
  voteAverage: { // adicionando nota do filme
    type: DataTypes.FLOAT,
    allowNull: true,
  },
  releaseDate: { // adicionando ano de lançamento
    type: DataTypes.DATEONLY,
    allowNull: true,
  },
});