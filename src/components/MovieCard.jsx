import StarRating from "./StarRating";
const MovieCard = ({ movie, setSelectedMovie }) => {
  return (
    <div className="bg-gray-800 rounded-xl overflow-hidden">
      <img
        src={movie.Poster}
        alt={movie.Title}
        className="w-full h-80 object-cover cursor-pointer"
        onClick={() => setSelectedMovie(movie.imdbID)}
      />

      <div className="p-4">
        <h2 className="text-xl font-bold">
          {movie.Title}
        </h2>

        <p>{movie.Year}</p>
        <StarRating movieRating={3} />
        <div className="p-4">
</div>
      </div>
    </div>
  );
};

export default MovieCard;