import React, { useContext, useState } from "react";
import GenreFilter from "../components/GenreFilter";
import { WatchListContext } from "../context/WatchListContext";
import Moviecard from "../components/Moviecard";

const Watchlist = () => {
  const { watchList, genreList } = useContext(WatchListContext);

  const [search, setSearch] = useState("");
  const [selectedGenre, setSelectedGenre] = useState("");

  const filteredMovies = watchList.filter((movie) => {
    const title =
      movie.title || movie.name || movie.original_title || "";

    const matchesSearch = title
      .toLowerCase()
      .includes(search.toLowerCase());

    const matchesGenre =
      selectedGenre === "" ||
      movie.genre_ids?.includes(Number(selectedGenre));

    return matchesSearch && matchesGenre;
  });

  return (
    <div className="p-4 pt-16">
      <input
        type="text"
        placeholder="Search Movies....."
        className="border bg-gray-900 text-white p-2 w-3/4 md:w-1/2 border-gray-700 rounded bg-opacity-60 backdrop-blur-md fixed top-16 left-1/2 transform -translate-x-1/2 z-10"
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="p-16 flex justify-center">
        <GenreFilter 
          genreList={genreList}
          setSelectedGenre={setSelectedGenre}
        />
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-16">
        {filteredMovies.map((movie) => (
          <Moviecard key={movie.id} movie={movie} />
        ))}
      </div>
    </div>
  );
};

export default Watchlist;
