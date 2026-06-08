const MovieModal = ({ movie, setSelectedMovie }) => {
  if (!movie) return null;

  return (
    <div className="fixed inset-0 bg-black/70 flex justify-center items-center p-4 z-50">
      <div className="bg-white text-black rounded-lg p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto relative">
        
        <button
          onClick={() => setSelectedMovie(null)}
          className="absolute top-3 right-3 text-red-500 text-xl font-bold"
        >
          ✕
        </button>

        <img
          src={
            movie.Poster !== "N/A"
              ? movie.Poster
              : "https://via.placeholder.com/300x450?text=No+Image"
          }
          alt={movie.Title}
          className="w-full rounded mb-4"
        />

        <h2 className="text-2xl font-bold mb-3">
          {movie.Title}
        </h2>

        <p>
          <strong>Year:</strong> {movie.Year}
        </p>

        <p>
          <strong>Genre:</strong> {movie.Genre}
        </p>

        <p>
          <strong>Released:</strong> {movie.Released}
        </p>

        <p>
          <strong>Actors:</strong> {movie.Actors}
        </p>

        <p>
          <strong>IMDb Rating:</strong> {movie.imdbRating}
        </p>

        <p className="mt-4">
          <strong>Plot:</strong> {movie.Plot}
        </p>
      </div>
    </div>
  );
};

export default MovieModal;