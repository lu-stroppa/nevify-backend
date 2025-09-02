import { Movie } from "../models/Movie.js";
import { Favorite } from "../models/Favorite.js";
import axios from "axios";
import jwt from "jsonwebtoken";
import {
  fetchNowPlayingFromTMDB,
  fetchTopRatedFromTMDB,
  getPopularMovies,
  searchMovies as tmdbSearchMovies,
  getMovieDetails,
  fetchUpcomingFromTMDB
} from "../services/tmdbService.js";

const TMDB_API_KEY = process.env.TMDB_KEY;

// =========================
// Buscar filmes populares ou top rated
// =========================
export const getMovies = async (req, res) => {
  try {
    const type = req.params.type; // "popular" ou "toprated"
    const urlType = type === "popular" ? "popular" : "top_rated";

    const url = `https://api.themoviedb.org/3/movie/${urlType}?api_key=${TMDB_API_KEY}&language=pt-BR&page=1`;

    const response = await axios.get(url);
    const moviesData = response.data.results;

    const movies = await Promise.all(
      moviesData.map(async m => {
        const [movie] = await Movie.findOrCreate({
          where: { tmdbId: m.id },
          defaults: {
            tmdbId: m.id,
            title: m.title || "Título não informado",
            posterPath: m.poster_path || "",
            overview: m.overview || "",
            voteAverage: m.vote_average || 0,
            releaseDate: m.release_date || null,
          }
        });
        return movie;
      })
    );

    let favoritesIds = [];
    const token = req.headers.authorization?.split(" ")[1];
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const userId = decoded.id;
      const favorites = await Favorite.findAll({ where: { userId } });
      favoritesIds = favorites.map(f => f.movieId);
    }

    const moviesWithFav = movies.map(m => ({
      id: m.id,
      tmdbId: m.tmdbId,
      title: m.title,
      posterPath: m.posterPath,
      overview: m.overview,
      voteAverage: m.voteAverage,
      releaseDate: m.releaseDate,
      isFavorite: favoritesIds.includes(m.id),
    }));

    res.json(moviesWithFav);
  } catch (err) {
    res.status(500).json({ error: "Não foi possível buscar filmes" });
  }
};

// =========================
// Pesquisar filmes por termo com paginação
// =========================
export const searchMovies = async (req, res) => {
  try {
    const query = req.query.q;
    const page = parseInt(req.query.page) || 1;

    if (!query) return res.status(400).json({ error: "É necessário informar o termo de pesquisa" });

    const url = `https://api.themoviedb.org/3/search/movie?api_key=${TMDB_API_KEY}&language=pt-BR&query=${encodeURIComponent(query)}&page=${page}&include_adult=false`;

    const response = await axios.get(url);
    const data = response.data;
    const moviesData = data.results;

    const movies = await Promise.all(
      moviesData.map(async m => {
        const [movie] = await Movie.findOrCreate({
          where: { tmdbId: m.id },
          defaults: {
            tmdbId: m.id,
            title: m.title || "Título não informado",
            posterPath: m.poster_path || "",
            overview: m.overview || "",
            voteAverage: m.vote_average || 0,
            releaseDate: m.release_date || null,
          }
        });
        return movie;
      })
    );

    let favoritesIds = [];
    const token = req.headers.authorization?.split(" ")[1];
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const userId = decoded.id;
      const favorites = await Favorite.findAll({ where: { userId } });
      favoritesIds = favorites.map(f => f.movieId);
    }

    const moviesWithFav = movies.map(m => ({
      id: m.id,
      tmdbId: m.tmdbId,
      title: m.title,
      posterPath: m.posterPath,
      overview: m.overview,
      voteAverage: m.voteAverage,
      releaseDate: m.releaseDate,
      isFavorite: favoritesIds.includes(m.id),
    }));

    res.json({
      results: moviesWithFav,
      page: data.page,
      totalPages: data.total_pages
    });
  } catch (err) {
    res.status(500).json({ error: "Não foi possível pesquisar filmes" });
  }
};

// =========================
// Filmes em cartaz
// =========================
export const getNowPlayingMovies = async (req, res) => {
  try {
    const moviesData = await fetchNowPlayingFromTMDB();

    const movies = await Promise.all(
      moviesData.map(async m => {
        const [movie] = await Movie.findOrCreate({
          where: { tmdbId: m.id },
          defaults: {
            tmdbId: m.id,
            title: m.title || "Título não informado",
            posterPath: m.poster_path || "",
            overview: m.overview || "",
            voteAverage: m.vote_average || 0,
            releaseDate: m.release_date || null,
          }
        });
        return movie;
      })
    );

    let favoritesIds = [];
    const token = req.headers.authorization?.split(" ")[1];
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const userId = decoded.id;
      const favorites = await Favorite.findAll({ where: { userId } });
      favoritesIds = favorites.map(f => f.movieId);
    }

    const moviesWithFav = movies.map(m => ({
      id: m.id,
      tmdbId: m.tmdbId,
      title: m.title,
      posterPath: m.posterPath,
      overview: m.overview,
      voteAverage: m.voteAverage,
      releaseDate: m.releaseDate,
      isFavorite: favoritesIds.includes(m.id),
    }));

    res.json(moviesWithFav);
  } catch (err) {
    res.status(500).json({ error: "Não foi possível buscar filmes em cartaz" });
  }
};

// =========================
// Próximas estreias
// =========================
export const getUpcomingMovies = async (req, res) => {
  try {
    const moviesData = await fetchUpcomingFromTMDB();

    const movies = await Promise.all(
      moviesData.map(async m => {
        const [movie] = await Movie.findOrCreate({
          where: { tmdbId: m.id },
          defaults: {
            tmdbId: m.id,
            title: m.title || "Título não informado",
            posterPath: m.poster_path || "",
            overview: m.overview || "",
            voteAverage: m.vote_average || 0,
            releaseDate: m.release_date || null,
          }
        });
        return movie;
      })
    );

    let favoritesIds = [];
    const token = req.headers.authorization?.split(" ")[1];
    if (token) {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      const userId = decoded.id;
      const favorites = await Favorite.findAll({ where: { userId } });
      favoritesIds = favorites.map(f => f.movieId);
    }

    const moviesWithFav = movies.map(m => ({
      id: m.id,
      tmdbId: m.tmdbId,
      title: m.title,
      posterPath: m.posterPath,
      overview: m.overview,
      voteAverage: m.voteAverage,
      releaseDate: m.releaseDate,
      isFavorite: favoritesIds.includes(m.id),
    }));

    res.json(moviesWithFav);
  } catch (err) {
    res.status(500).json({ error: "Não foi possível buscar próximas estreias" });
  }
};