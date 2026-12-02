import { createContext, useEffect, useState } from "react";
import { products } from "../assets/assets";
import { toast } from "react-toastify";

export const ShopContext = createContext({
  products: [],
  currency_symbol: "$",
  delivery_fee: 10,
});

const ShopContextProvider = ({ children }) => {
  const currency_symbol = "$";
  const delivery_fee = 10;

  const [search, setSearch] = useState("");
  const [showSearch, setShowSearch] = useState(false);

  const [cart, setCart] = useState({});

  const addtoCart = async (itemId, size) => {

    // size not selected
    if(!size){
      toast.error('Size not selected');
    }

    // Copy cart
    let cartData = structuredClone(cart);
    return;

    // Check if product exists
    if (cartData[itemId]) {
      // Check if size exists
      if (cartData[itemId][size]) {
        // Increase quantity
        cartData[itemId][size] += 1;
      } else {
        // Add new size
        cartData[itemId][size] = 1;
      }
    } else {
      // Add new product
      cartData[itemId] = {};

      // Set initial quantity
      cartData[itemId][size] = 1;
    }

    // Update cart
    setCart(cartData);
  };

  const value = {
    products,
    currency_symbol,
    delivery_fee,
    search,
    setSearch,
    showSearch,
    setShowSearch,
    cart,
    addtoCart,
  };

  useEffect(() => {
    console.log(cart);
  }, [cart]);

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider;
