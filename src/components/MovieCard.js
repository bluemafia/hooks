import React from "react";
import "./MovieCard.css";

const MovieCard = ({ movie }) => {
  return (
    <div className="movie-card">
      <img className="movie-img" src={movie.posterURL} alt={movie.title} />
      <h3 className="movie-title">{movie.title}</h3>
      <p className="movie-desc">{movie.description}</p>
      <div className="movie-rating">⭐ {movie.rating} / 5</div>
    </div>
  );
};

export default MovieCard;
