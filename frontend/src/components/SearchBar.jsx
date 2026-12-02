import React, { useContext, useEffect, useState } from "react";
import { assets } from "../assets/assets";
import { ShopContext } from "../context/ShopContext";
import { useLocation } from "react-router-dom";

const SearchBar = () => {
  const { search, setSearch, showSearch, setShowSearch } =
    useContext(ShopContext);

  const [visible, setVisible] = useState(false);
  const  location = useLocation();

  useEffect(() => {
    if (location.pathname.includes('collection')) {
      setVisible(true);
    }
    else{
      setVisible(false);
    }
  }, [location]);



  return (
    showSearch && visible ? (
      <div className="border-t border-b bg-gray-50 text-center">
        <div className="inline-flex items-center justify-center border-gray-400 px-5 gap-4 sm:w-1/2">
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search here"
            className="flex-1 border text-sm outline-none border-gray-400 my-4 w-3/4 sm:w-2/4 text-center  rounded-full"
          />
          <img
            src={assets.search_icon}
            alt="search-icon"
            className="w-4"
          />
        </div>
        <img
          src={assets.cross_icon}
          alt="Close search"
          className="inline w-3 cursor-pointer"
          onClick={() => setShowSearch(false)}
        />
      </div>
    ) : null
  );
};

export default SearchBar;
