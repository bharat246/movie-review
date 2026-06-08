import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import MovieList from "./components/MovieList";
import MovieModal from "./components/MovieModal";

function App() {
  const [movies, setMovies] = useState([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState(null);

  // Pagination
  const [currentPage, setCurrentPage] = useState(1);
  const moviesPerPage = 8;

  const API_KEY = "cbdaa1a1";

  useEffect(() => {
    fetchMovies("");
  }, []);

  // Search Movies
  const fetchMovies = async (query = "") => {
    setLoading(true);

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&s=${query}`
      );

      const data = await response.json();

      if (data.Search) {
        setMovies(data.Search);
        setCurrentPage(1);
      } else {
        setMovies([]);
      }
    } catch (error) {
      console.log(error);
    }

    setLoading(false);
  };

  // Fetch Full Movie Details
  const fetchMovieDetails = async (id) => {
    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=${API_KEY}&i=${id}`
      );

      const data = await response.json();

      setSelectedMovie(data);
    } catch (error) {
      console.log(error);
    }
  };

  const handleSearch = () => {
    if (search.trim() === "") {
      fetchMovies("");
    } else {
      fetchMovies(search);
    }
  };

  // Pagination Logic
  const indexOfLastMovie = currentPage * moviesPerPage;
  const indexOfFirstMovie = indexOfLastMovie - moviesPerPage;

  const currentMovies = movies.slice(
    indexOfFirstMovie,
    indexOfLastMovie
  );

  const totalPages = Math.ceil(
    movies.length / moviesPerPage
  );

  return (
    <div>
      <Navbar />

      <div className="p-5">

        {/* Search Section */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">
          <SearchBar
            search={search}
            setSearch={setSearch}
          />

          <button
            onClick={handleSearch}
            className="bg-yellow-400 px-4 py-2 rounded text-black font-semibold"
          >
            Search
          </button>
        </div>

        {/* Movies */}
        {loading ? (
          <h2 className="text-center text-xl">
            Loading...
          </h2>
        ) : (
          <MovieList
            movies={currentMovies}
            setSelectedMovie={fetchMovieDetails}
          />
        )}

        {/* Pagination */}
        {!loading && movies.length > 0 && (
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              disabled={currentPage === 1}
              onClick={() =>
                setCurrentPage(currentPage - 1)
              }
              className="bg-yellow-400 text-black px-4 py-2 rounded disabled:opacity-50"
            >
              Prev
            </button>

            <span className="font-semibold">
              Page {currentPage} of {totalPages}
            </span>

            <button
              disabled={currentPage === totalPages}
              onClick={() =>
                setCurrentPage(currentPage + 1)
              }
              className="bg-yellow-400 text-black px-4 py-2 rounded disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}

        {/* Movie Details Modal */}
        <MovieModal
          movie={selectedMovie}
          setSelectedMovie={setSelectedMovie}
        />
      </div>
    </div>
  );
}

export default App;