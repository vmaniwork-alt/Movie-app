import React from "react";

const GenreFilter = ({ genreList = [], setSelectedGenre }) => {
  return (
    <div>
      <select
        className="bg-gray-700 opacity-60 backdrop-blur-md text-white p-2 rounded mb-4 border"
        onChange={(e) => setSelectedGenre(e.target.value)}
      >
        <option value="">Select Genre</option>

        {genreList.map((genre) => (
          <option key={genre.id} value={genre.id}>
            {genre.name}
          </option>
        ))}
      </select>
    </div>
  );
};

export default GenreFilter;
