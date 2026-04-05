import "../css/Favorites.css";
import { useMovieContext } from "../Contexts/MovieContext";
import MovieCard from "../Components/MovieCard";
function Favorites() {
  const { favoriteMovies } = useMovieContext();
  if (favoriteMovies && favoriteMovies.length > 0) {
    return (
      <div className="movies-container">
        {favoriteMovies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    );
  } else {
    return (
      <div className="favorites">
        <div className="favorites-empty">
          <h2>No Favorites Added Yet</h2>
          <p>Click on a movie to add it to your favorites.</p>
        </div>
      </div>
    );
  }
}

export default Favorites;
