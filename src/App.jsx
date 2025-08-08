import { useState } from "react";
import MovieList from "./components/MovieList";
import Filter from "./components/Filter";
import AddMovieForm from "./components/AddMovieForm";

export default function App() {
  const [movies, setMovies] = useState([
    {
      title: "Inception",
      description: "A thief who steals corporate secrets through dream-sharing tech.",
      posterURL: "https://m.media-amazon.com/images/I/51v5ZpFyaFL._AC_.jpg",
      rating: 5
    },
    {
      title: "Breaking Bad",
      description: "A chemistry teacher turns to a life of crime.",
      posterURL: "https://m.media-amazon.com/images/I/81kRz2vIbtL._AC_SL1500_.jpg",
      rating: 5
    }
  ]);

  const [filterTitle, setFilterTitle] = useState("");
  const [filterRate, setFilterRate] = useState(0);

  const addMovie = (movie) => {
    setMovies([...movies, movie]);
  };

  const filteredMovies = movies.filter(
    (m) =>
      m.title.toLowerCase().includes(filterTitle.toLowerCase()) &&
      m.rating >= filterRate
  );

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1>🎬 My Movie App</h1>
      <Filter
        filterTitle={filterTitle}
        setFilterTitle={setFilterTitle}
        filterRate={filterRate}
        setFilterRate={setFilterRate}
      />
      <AddMovieForm addMovie={addMovie} />
      <MovieList movies={filteredMovies} />
    </div>
  );
}
