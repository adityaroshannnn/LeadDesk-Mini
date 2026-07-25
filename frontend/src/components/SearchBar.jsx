import React, { useState } from 'react';

const SearchBar = ({ onSearch }) => {
  const [query, setQuery] = useState('');

  const handleChange = (e) => {
    const value = e.target.value;
    setQuery(value);
    onSearch(value); // Live search on type
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch(query);
  };

  return (
    <form className="d-flex" onSubmit={handleSubmit} style={{ maxWidth: '350px', width: '100%' }}>
      <div className="input-group">
        <span className="input-group-text bg-white border-end-0">
          <i className="bi bi-search text-muted"></i>
        </span>
        <input
          type="text"
          className="form-control border-start-0 ps-0"
          placeholder="Search by name or email..."
          value={query}
          onChange={handleChange}
        />
        {query && (
          <button 
            className="btn btn-outline-secondary border-start-0 border-end-0 bg-white" 
            type="button"
            onClick={() => {
              setQuery('');
              onSearch('');
            }}
          >
            <i className="bi bi-x-lg text-muted"></i>
          </button>
        )}
      </div>
    </form>
  );
};

export default SearchBar;
