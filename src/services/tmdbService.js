import fetch from "node-fetch";
import { TMDB_KEY, TMDB_BASE_URL } from "../config/tmdbConfig.js";

// =========================
// Buscar filmes populares
// =========================
export async function getPopularMovies() {
  const url = `${TMDB_BASE_URL}/movie/popular?api_key=${TMDB_KEY}&language=pt-BR&page=1`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Erro ao buscar filmes populares do TMDB");
  const data = await res.json();
  return data.results;
}

// =========================
// Pesquisar filmes por termo (com página)
// =========================
export async function searchMovies(query, page = 1) {
  const url = `${TMDB_BASE_URL}/search/movie?api_key=${TMDB_KEY}&language=pt-BR&query=${encodeURIComponent(query)}&page=${page}&include_adult=false`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Erro ao pesquisar filmes no TMDB");
  const data = await res.json();
  return data;
}

// =========================
// Buscar detalhes de um filme específico
// =========================
export async function getMovieDetails(id) {
  const url = `${TMDB_BASE_URL}/movie/${id}?api_key=${TMDB_KEY}&language=pt-BR`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Erro ao buscar detalhes do filme no TMDB");
  const data = await res.json();
  return data;
}

// =========================
// Filmes mais bem avaliados
// =========================
export async function fetchTopRatedFromTMDB() {
  const url = `${TMDB_BASE_URL}/movie/top_rated?api_key=${TMDB_KEY}&language=pt-BR&page=1`;
  const res = await fetch(url);
  if (!res.ok) throw new Error("Erro ao buscar filmes top rated");
  const data = await res.json();
  return data.results;
}

// =========================
// Filmes em cartaz (Now Playing)
// =========================
export async function fetchNowPlayingFromTMDB() {
    const url = `${TMDB_BASE_URL}/movie/now_playing?api_key=${TMDB_KEY}&language=pt-BR&page=1`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Erro ao buscar filmes em cartaz");
    const data = await res.json();
    return data.results;
}

// =========================
// Próximas estreias
// =========================
export async function fetchUpcomingFromTMDB() {
    const url = `${TMDB_BASE_URL}/movie/upcoming?api_key=${TMDB_KEY}&language=pt-BR&page=1`;
    const res = await fetch(url);
    if (!res.ok) throw new Error("Erro ao buscar próximas estreias");
    const data = await res.json();
    return data.results;
}
