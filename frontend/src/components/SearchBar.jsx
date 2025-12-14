// SearchBar component allows the user to input a search query
const SearchBar = ({ onSearch }) => {
  return (
    <div className="search-bar">
      {/* Input field for typing search terms */}
      <input
        type="text"
        placeholder="Search sweets..."
        // Call the onSearch callback on every input change
        onChange={(e) => onSearch(e.target.value)}
      />
    </div>
  );
};

export default SearchBar;
