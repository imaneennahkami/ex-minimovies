import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function MovieDetails() {

  const { id } = useParams();

  const [movie, setMovie] = useState(null);

  const API_KEY = "4a3b711b";

  useEffect(() => {

    const getDetails = async () => {

      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}&plot=full`
      );

      const data = await response.json();

      setMovie(data);

    };

    getDetails();

  }, [id]);

  if (!movie) {
    return <p>Loading...</p>;
  }

  return (
    <div>

      <h1>{movie.Title}</h1>

      <img src={movie.Poster} alt={movie.Title} width="200" />

      <p>Year: {movie.Year}</p>

      <p>Genre: {movie.Genre}</p>

      <p>Actors: {movie.Actors}</p>

      <p>Director: {movie.Director}</p>

      <p>IMDB Rating: {movie.imdbRating}</p>

      <p>Synopsis: {movie.Plot}</p>

    </div>
  );
}

export default MovieDetails;