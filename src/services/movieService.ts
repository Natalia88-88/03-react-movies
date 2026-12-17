import type { Movie } from "@/types/movie";

type MoviesResponse = {
  results: Movie[];
};

const BASE_URL = "https://api.themoviedb.org/3/search/movie";

export const fetchMovies = async (query: string): Promise<Movie[]> => {
  const params = new URLSearchParams({
    query: query,
  });

  const res = await fetch(`${BASE_URL}?${params}`, {
    headers: {
      Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`,
      //   accept: "application/json",
    },
  });

  if (!res.ok) {
    throw new Error("Failed to fetch movies");
  }

  const data: MoviesResponse = await res.json();

  return data.results;
};
