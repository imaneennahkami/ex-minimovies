import { Link } from "react-router-dom";

function MovieCard({ movie }) {

  return (
    <div className="card">

      <img
        src={movie.Poster !== "N/A" ? movie.Poster : ""}
        alt={movie.Title}
        width="150"
      />

      <h3>{movie.Title}</h3>

      <p>{movie.Year}</p>

      <Link to={`/movie/${movie.imdbID}`}>
        Details
      </Link>

    </div>
  );
}

export default MovieCard;