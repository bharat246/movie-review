import MovieCard from "./MovieCard";

const MovieList = ({ movies, setSelectedMovie }) => {
  if (!movies || movies.length === 0) {
    return (
      <h2 className="text-center text-xl mt-10">
        No Movies Found
      </h2>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
      {movies.map((movie) => (
        <MovieCard
          key={movie.imdbID}
          movie={movie}
          setSelectedMovie={setSelectedMovie}
        />
      ))}
    </div>
  );
};

export default MovieList;