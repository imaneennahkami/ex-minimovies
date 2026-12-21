import { useEffect, useState } from "react";
import MovieCard from "../components/MovieCard";

function Home() {

  const [movies, setMovies] = useState([]);

  const API_KEY = "4a3b711b";

  const ids = [
    "tt0111161",
    "tt0068646",
    "tt0468569",
    "tt0167260"
  ];

  useEffect(() => {

    const getMovies = async () => {

      const results = await Promise.all(
        ids.map(async (id) => {

          const response = await fetch(
            `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
          );

          return response.json();

        })
      );

      setMovies(results);

    };

    getMovies();

  }, []);

  return (
    <div>

      <h1>Trending Movies</h1>

      {movies.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
        />
      ))}

    </div>
  );
}

export default Home;