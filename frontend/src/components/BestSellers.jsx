import React, { useContext, useEffect, useState } from "react";
import Title from "./Title";
import { products } from "../assets/assets";
import { ShopContext } from "../context/ShopContext";
import ProductItem from "./ProductItem";

const BestSellers = ({ bestseller }) => {
  const { products } = useContext(ShopContext);

  const [bestSeller, setBestSellers] = useState([]);

  useEffect(() => {
    const bestProducts = products.filter((item) => item.bestseller);
    setBestSellers(bestProducts.slice(0, 5));
  }, []);

  return (
    <div className="my-10">
      <div className="py-10 text-4xl">
        <Title text1={"Best"} text2={"Sellers"} />
      </div>

      {
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
         {bestSeller.map((item) => {
            return <ProductItem
              key={item._id}
              id={item._id}
              image={item.image}
              name={item.name}
              price={item.price}
            />;
          })}
        </div>
      }
    </div>
  );
};

export default BestSellers;
