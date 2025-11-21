import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { WatchListContext } from "../context/WatchListContext";

const Nvabar = () => {
  const { watchList } = useContext(WatchListContext);

  return (
    <nav className="bg-gray-900 text-white flex justify-between p-4 w-full fixed top-0 z-10">
      <Link to="/" className="text-xl font-bold">Movie App</Link>
      <Link to="/watchlist" className="text-xl">
        Watchlist({watchList.length})
      </Link>
    </nav>
  );
};

export default Nvabar;
