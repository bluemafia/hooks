import React, { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import "./App.css";

function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A thief enters dreams to steal secrets.",
      posterURL: "https://m.media-amazon.com/images/I/51zUbui+gbL._AC_.jpg",
      rating: 5,
    },
    {
      title: "Breaking Bad",
      description: "A chemistry teacher becomes a drug lord.",
      posterURL:
        "https://m.media-amazon.com/images/I/81twcPjRhuL._AC_SL1500_.jpg",
      rating: 5,
    },
    {
      title: "Interstellar",
      description: "Explorers travel through space to save humanity.",
      posterURL: "https://m.media-amazon.com/images/I/91kFYg4fX3L._SY679_.jpg",
      rating: 4,
    },
  ]);

  const [searchTitle, setSearchTitle] = useState("");
  const [searchRate, setSearchRate] = useState(0);

  const addMovie = () => {
    const title = prompt("Enter movie title:");
    const description = prompt("Enter movie description:");
    const posterURL = prompt("Enter movie poster URL:");
    const rating = Number(prompt("Enter movie rating (1-5):"));

    const newMovie = { title, description, posterURL, rating };
    setMovies([...movies, newMovie]);
  };

  return (
    <div className="app-container">
      <h1 className="heading">🎬 My Movie App</h1>

      <Filter setSearchTitle={setSearchTitle} setSearchRate={setSearchRate} />

      <button className="btn-add" onClick={addMovie}>
        ➕ Add Movie
      </button>

      <MovieList
        movies={movies.filter(
          (movie) =>
            movie.title.toLowerCase().includes(searchTitle.toLowerCase()) &&
            movie.rating >= searchRate
        )}
      />
    </div>
  );
}

export default App;
