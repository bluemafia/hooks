import React from "react";
import "./Filter.css";

const Filter = ({ setSearchTitle, setSearchRate }) => {
  return (
    <div className="filter-container">
      <input
        className="input"
        type="text"
        placeholder="Search by Title..."
        onChange={(e) => setSearchTitle(e.target.value)}
      />

      <input
        className="input"
        type="number"
        placeholder="Min Rating (0-5)"
        min="0"
        max="5"
        onChange={(e) => setSearchRate(Number(e.target.value))}
      />
    </div>
  );
};

export default Filter;
