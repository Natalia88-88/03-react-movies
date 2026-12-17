import styles from "./App.module.css";
import { useState } from "react";
import { Toaster, toast } from "sonner";

import { SearchBar } from "@/components/SearchBar/SearchBar";
import { Loader } from "@/components/Loader/Loader";
import { ErrorMessage } from "@/components/ErrorMessage/ErrorMessage";
import { MovieGrid } from "@/components/MovieGrid/MovieGrid";
import { MovieModal } from "@/components/MovieModal/MovieModal";

import { fetchMovies } from "@/services/movieService";
import type { Movie } from "@/types/movie";

export function App() {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [selectedMovie, setSelectedMovie] = useState<Movie | null>(null);

  const searchMovies = async (query: string): Promise<void> => {
    setMovies([]);
    setIsError(false);
    setIsLoading(true);

    try {
      const data = await fetchMovies(query);

      if (data.length === 0) {
        toast.error("No movies found for your request.");
      }

      setMovies(data);
    } catch {
      setIsError(true);
    } finally {
      setIsLoading(false);
    }
  };

  const selectMovie = (movie: Movie): void => {
    setSelectedMovie(movie);
  };

  const closeModal = (): void => {
    setSelectedMovie(null);
  };

  return (
    <div className={styles.app}>
      <SearchBar onSubmit={searchMovies} />

      <main className={styles.container}>
        {isLoading ? (
          <Loader />
        ) : isError ? (
          <ErrorMessage />
        ) : (
          movies.length > 0 && (
            <MovieGrid movies={movies} onSelect={selectMovie} />
          )
        )}
      </main>

      {selectedMovie !== null && (
        <MovieModal movie={selectedMovie} onClose={closeModal} />
      )}

      <Toaster />
    </div>
  );
}
