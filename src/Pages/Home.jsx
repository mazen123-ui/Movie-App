import "../css/Home.css";
import MovieCard from "../Components/MovieCard";
import { useState, useEffect } from "react";
import { searchMovies, getPopularMovies } from "../Servieces/api";
function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [movies, setMovies] = useState([]);
  // we used useEffect because we want to render the popular movies only once when the page loads
  useEffect(() => {
    getPopularMovies().then((data) => setMovies(data));
  }, []);
  const handleInputSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim() === "") {
      alert("Please enter a search query");
      setSearchQuery("");
    } else {
      searchMovies(searchQuery).then((data) => setMovies(data));
    }
  };
  return (
    <div className="home">
      <form className="search-form" onSubmit={handleInputSearch}>
        <input
          type="text"
          placeholder="Search Here"
          className="search-input"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button type="submit" className="search-btn">
          Search
        </button>
      </form>
      <div className="movies-container">
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
}

export default Home;
