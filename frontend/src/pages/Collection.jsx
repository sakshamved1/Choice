import React, { useContext, useEffect, useState } from "react";

import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";

import Title from "../components/Title";
import ProductItem from "../components/ProductItem";

// import ProductItem from '../components/ProductItem';

const Collection = () => {
  const { products, search } = useContext(ShopContext);

  const [showFilter, setShowFilter] = useState(false);

  const [filterProduct, setFilterProducts] = useState([]);

  const [category, setCategory] = useState([]);
  const [subCategory, setSubCategory] = useState([]);

  const [sortType, setSortType] = useState("relevant");

  const toggleCategory = (e) => {
    const value = e.target.value;
    const updatedCategory = category.includes(value)
      ? category.filter((item) => item !== value)
      : [...category, value];
    setCategory(updatedCategory);
  };

  const toggleSubCategory = (e) => {
    const value = e.target.value;
    const updatedSubCategory = subCategory.includes(value)
      ? subCategory.filter((item) => item !== value)
      : [...subCategory, value];
    setSubCategory(updatedSubCategory);
  };

  useEffect(() => {
    const searchTerm = search.trim().toLowerCase();
    const filteredProducts = products.filter(
      (item) =>
        (category.length === 0 || category.includes(item.category)) &&
        (subCategory.length === 0 ||
          subCategory.includes(item.subCategory)) &&
        (searchTerm === "" || item.name.toLowerCase().includes(searchTerm)),
    );
    switch (sortType) {
      case "low-high":
        filteredProducts.sort((a, b) => a.price - b.price);
        break;

      case "high-low":
        filteredProducts.sort((a, b) => b.price - a.price);
        break;

      default:
        break;
    }

    setFilterProducts(filteredProducts);
  }, [products, category, subCategory, search, sortType]);


  return (
    <div className="flex flex-col sm:flex-row gap-1 sm:gap-10 pt-10 border-t">
      {/* filters */}
      <div className="min-w-60">
        <p
          onClick={() => setShowFilter(!showFilter)}
          className="my-2 text-xl flex item-center cursor-pointer gap-2"
        >
          Filters
          <img
            src={assets.dropdown_icon}
            className={`h-3 my-2 sm:hidden ${showFilter ? "rotate-90" : ""}`}
            alt="dropdown-menu"
          />
        </p>

        {/* Category */}
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? "" : "hidden"} sm:block`}
        >
          <p className="mb-3 text-gray-400 font-semibold">Categories</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700 ">
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                value={"Men"}
                onChange={toggleCategory}
              />{" "}
              Men
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                value={"Women"}
                onChange={toggleCategory}
              />{" "}
              Women
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                value={"Kids"}
                onChange={toggleCategory}
              />{" "}
              Kids
            </p>
          </div>
        </div>

        {/* Sub Category */}
        <div
          className={`border border-gray-300 pl-5 py-3 mt-6 ${showFilter ? "" : "hidden"} sm:block`}
        >
          <p className="mb-3 text-gray-400 font-semibold"> Type</p>
          <div className="flex flex-col gap-2 text-sm font-light text-gray-700 ">
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                value={"Topwear"}
                onChange={toggleSubCategory}
              />
              Topwear
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                value={"Bottomwear"}
                onChange={toggleSubCategory}
              />
              BottomWear
            </p>
            <p className="flex gap-2">
              <input
                type="checkbox"
                className="w-3"
                value={"Winterwear"}
                onChange={toggleSubCategory}
              />
              Winterwear
            </p>
          </div>
        </div>
      </div>

      {/* right side */}
      <div className="flex-1">
        <div className="flex justify-between text-base sm:text-2xl mb-4">
          <Title text1={"All"} text2={"Collections"} />

          {/* sort */}
          <select
            className="border-2 border-gray-300 text-sm px-2"
            value={sortType}
            onChange={(e) => {
              setSortType(e.target.value);
            }}
          >
            <option value="relevant">Sort By : Relevant</option>
            <option value="low-high">Sort By : Low to High</option>
            <option value="high-low">Sort By : High-Low</option>
          </select>
        </div>

        {/* Map Products */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 gap-4">
          {filterProduct.map((item) => {
            return (
              <ProductItem
                key={item._id}
                id={item._id}
                image={item.image}
                name={item.name}
                price={item.price}
              />
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Collection;
