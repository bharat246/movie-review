const SearchBar = ({ search, setSearch }) => {
  return (
    <input
      type="text"
      placeholder="Search movies..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="w-full md:w-1/2 p-3 rounded-lg text-black"
      
    />
    
  );
};

export default SearchBar;