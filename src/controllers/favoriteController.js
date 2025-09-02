// backend/src/controllers/favoriteController.js
import { Favorite } from "../models/Favorite.js";
import { Movie } from "../models/Movie.js";
import jwt from "jsonwebtoken";

// =====================
// Adicionar favorito
// =====================
export const addFavorite = async (req, res) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) return res.status(401).json({ message: "Token não fornecido" });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const userId = decoded.id;

        const { id: tmdbId, title, poster_path, vote_average, release_date, overview } = req.body;
        if (!tmdbId) return res.status(400).json({ message: "movieId (tmdbId) é obrigatório" });

        // Verificar se o filme já existe na tabela Movies
        let movie = await Movie.findOne({ where: { tmdbId } });
        if (!movie) {
            movie = await Movie.create({
                tmdbId,
                title,
                posterPath: poster_path,
                voteAverage: vote_average || 0,
                releaseDate: release_date || null,
                overview: overview || "", // <-- salvar a descrição
            });
        }

        // Criar favorito
        const [favorite, created] = await Favorite.findOrCreate({
            where: { userId, movieId: movie.id }
        });

        if (!created) return res.status(400).json({ message: "Filme já está nos favoritos" });

        res.status(201).json({ 
            id: favorite.id, 
            userId: favorite.userId, 
            movieId: movie.id, 
            title: movie.title, 
            posterPath: movie.posterPath,
            voteAverage: movie.voteAverage,
            releaseDate: movie.releaseDate,
            overview: movie.overview
        });

    } catch (err) {
        console.error("Erro ao adicionar favorito:", err);
        res.status(500).json({ message: "Erro ao adicionar favorito" });
    }
};

// =====================
// Remover favorito
// =====================
export const removeFavorite = async (req, res) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) return res.status(401).json({ message: "Token não fornecido" });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const userId = decoded.id;
        const movieId = req.params.id;

        const deleted = await Favorite.destroy({ where: { userId, movieId } });
        if (!deleted) return res.status(404).json({ message: "Favorito não encontrado" });

        res.json({ message: "Favorito removido" });

    } catch (err) {
        console.error("Erro ao remover favorito:", err);
        res.status(500).json({ message: "Erro ao remover favorito" });
    }
};

// =====================
// Listar favoritos do usuário
// =====================
export const getFavoritesByUser = async (req, res) => {
    try {
        const token = req.headers.authorization?.split(" ")[1];
        if (!token) return res.status(401).json({ message: "Token não fornecido" });

        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const userId = decoded.id;

        const favorites = await Favorite.findAll({
            where: { userId },
            include: [{ model: Movie }]
        });

        const formatted = favorites.map(fav => ({
            id: fav.id,
            userId: fav.userId,
            movieId: fav.Movie?.id || null,
            title: fav.Movie?.title || "Sem título",
            posterPath: fav.Movie?.posterPath || "",
            voteAverage: fav.Movie?.voteAverage || 0,
            releaseDate: fav.Movie?.releaseDate || null,
            overview: fav.Movie?.overview || "Descrição não disponível" // <-- agora incluído
        }));

        res.json(formatted);

    } catch (err) {
        console.error("Erro ao buscar favoritos:", err);
        res.status(500).json({ message: "Erro ao buscar favoritos" });
    }
};