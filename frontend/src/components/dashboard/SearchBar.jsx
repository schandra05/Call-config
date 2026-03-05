import React from 'react';
import '../../styles/dashboard.css'; // only if not already imported globally

const SearchBar = ({ searchQuery, setSearchQuery }) => {
  return (
    <input
      className="search-input"
      type="text"
      placeholder="Search by name or phone..."
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
    />
  );
};

export default SearchBar;