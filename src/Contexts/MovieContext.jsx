import { createContext, useState, useEffect, useContext } from "react";

const MovieContext = createContext();
export const useMovieContext = () => useContext(MovieContext);
export const MovieProvider = ({ children }) => {
  const [favoriteMovies, setFavoriteMovies] = useState(() => {
    const storedMovies = localStorage.getItem("favorites");
    return storedMovies ? JSON.parse(storedMovies) : [];
  });

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favoriteMovies));
  }, [favoriteMovies]);

  const addFavoriteMovie = (movie) => {
    setFavoriteMovies((prevMovies) => [...prevMovies, movie]);
  };
  const removeFavoriteMovie = (movieId) => {
    setFavoriteMovies((prevMovies) =>
      prevMovies.filter((m) => m.id !== movieId),
    );
  };
  const isFavorite = (movieId) => {
    return favoriteMovies.some((m) => m.id === movieId);
  };
  const value = {
    favoriteMovies,
    addFavoriteMovie,
    removeFavoriteMovie,
    isFavorite,
  };
  return (
    <MovieContext.Provider value={value}>{children}</MovieContext.Provider>
  );
};
