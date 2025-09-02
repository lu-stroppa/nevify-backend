import { Rating } from "../models/Rating.js";
import { Movie } from "../models/Movie.js";

// Adicionar avaliação
export const addRating = async (req, res) => {
    const userId = req.user.id;
    const { movieId, score, comment } = req.body;

    try {
        const rating = await Rating.create({ userId, movieId, score, comment });
        res.status(201).json(rating);
    } catch (err) {
        console.error("Erro ao adicionar avaliação:", err);
        res.status(500).json({ error: "Não foi possível adicionar avaliação" });
    }
};

// Listar todas avaliações
export const getRatings = async (req, res) => {
    try {
        const ratings = await Rating.findAll({ include: [{ model: Movie }] });
        const formatted = ratings.map(r => ({
            id: r.id,
            movieId: r.movieId,
            movieTitle: r.movie?.title || "",
            score: r.score,
            comment: r.comment
        }));
        res.json(formatted);
    } catch (err) {
        console.error("Erro ao buscar avaliações:", err);
        res.status(500).json({ error: "Não foi possível buscar avaliações" });
    }
};