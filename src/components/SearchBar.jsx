import React, { useState } from "react";

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(query.trim());
    setQuery("");
  };

  return (
    <form
      onSubmit={handleSearch}
      className="flex justify-center mb-6 w-full max-w-xl"
    >
      <input
        type="text"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search city..."
        className="flex-1 px-4 py-2 rounded-l-full border-none shadow-md focus:outline-none"
      />
      <button
        type="submit"
        className="px-6 py-2 bg-indigo-600 text-white rounded-r-full shadow-md hover:bg-indigo-700 transition"
      >
        🔍
      </button>
    </form>
  );
};

export default SearchBar;
