import { useState } from "react";
import SearchForm from "../components/SearchForm";
import MovieCard from "../components/MovieCard";

function Movies() {

  const [movies, setMovies] = useState([]);

  const [error, setError] = useState("");

  const API_KEY = "4a3b711b";

  const searchMovies = async (search) => {

    const response = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${search}`
    );

    const data = await response.json();

    if (data.Response === "True") {

      setMovies(data.Search);
      setError("");

    } else {

      setMovies([]);
      setError("No movies found");

    }
  };

  return (
    <div>

      <h1>Search Movies</h1>

      <SearchForm onSearch={searchMovies} />

      <h2>Results</h2>

      {error && <p>{error}</p>}

      {movies.map((movie) => (

        <MovieCard
          key={movie.imdbID}
          movie={movie}
        />

      ))}

    </div>
  );
}

export default Movies;