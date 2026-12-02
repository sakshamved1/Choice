import React, { useContext, useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { ShopContext } from "../context/ShopContext";
import { assets } from "../assets/assets";

import Title from "../components/Title";
import RelatedProducts from "../components/RelatedProducts";

const Product = () => {
  //product id
  const { productId } = useParams();

  // products
  const { products, currency_symbol, addtoCart } = useContext(ShopContext);

  // State varibale for storing
  const [productData, setProductData] = useState(false);

  // store image to view
  const [image, setImage] = useState("");

  // Set size
  const [size,setSize] =  useState('');

  const fetchProductData = async () => {
    products.map((item) => {
      if (item._id === productId) {
        setProductData(item);
        // console.log(item);

        setImage(item.image[0]);

        return null;
      }
    });
  };

  useEffect(() => {
    fetchProductData();
  }, [productId, products]);

  // Find related products
  const relatedProducts = products.filter((item) => {
    return (
      item.category === productData.category &&
      item.subCategory === productData.subCategory &&
      item._id !== productId
    );
  });

  return productData ? (
    <div className="border-t-2 pt-10 transition-opacity ease-in duration-500 opacity-100">
      {/* product Data */}
      <div className="flex gap-12 sm:gap-12 flex-col sm:flex-row">
        {/* Product image */}
        <div className="flex-1 flex flex-col-reverse gap-3 sm:flex-row">
          <div className="flex justify-between gap-2 overflow-x-auto sm:w-[18.7%] sm:flex-col sm:justify-start sm:overflow-y-auto">
            {productData.image.map((item, index) => {
              return (
                <img
                  key={index}
                  src={item}
                  alt="product-image"
                  onClick={() => setImage(item)}
                    className="w-[20%] sm:mb-3 sm:w-full shrink-0 cursor-pointer"
                />
              );
            })}
          </div>
          <div className="w-full sm:w-[80%]">
            <img src={image} alt="product-image" className="w-full" />
          </div>
        </div>
        {/* Product info */}
        <div className="flex-1">
          <h1 className="font-semibold text-xl mt-2">{productData.name}</h1>
          <div className="flex items-center my-2">
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_icon} alt="" className="w-3 5" />
            <img src={assets.star_dull_icon} alt="" className="w-3 5" />
          </div>

          {/* Price & description*/}
          <div className="">
            <p className="font-semibold text-l py-3 ">{currency_symbol}{productData.price}</p>
            <p className="text-sm">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo sunt
              pariatur, non laudantium facilis a.{" "}
            </p>
          </div>

          {/* Size */}
          <div className="">
            <p className="my-2 font-semibold">Select Size</p>
            <div className="sizes flex  gap-4">
              {productData.sizes.map((item) => {
                return (
                  <button
                    type="button"
                    className={`border border-gray-400 px-4 py-2 ${size === item ?  'bg-black text-white' : 'border-gray-400'}`}
                    onClick={() => setSize(item)}
                  >
                    {item}
                  </button>
                );
              })}
            </div>

            <input
              type="button"
              value="Add to Cart"
              onClick={() => addtoCart(productData._id, size)}
              className="flex-1 bg-black text-white my-6 p-4 w-80 active:bg-gray-600"
            />
          </div>

          {/* Shipping & return details */}
          <div className="">
            <p className="text-xs my-0.5 opacity-60">
              Free shipping on order over $100
            </p>
            <p className="text-xs my-0.5 opacity-60">30 days easy returns.</p>
          </div>
        </div>
      </div>

      


      {/* Related Products */}

      <RelatedProducts category = {productData.category} subCategory = {productData.subCategory}/>;

      
      
    </div>
  ) : (
    <div className="opacity-0"></div>
  );
};

export default Product;
