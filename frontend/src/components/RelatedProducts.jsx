import React, { useContext, useEffect, useState } from 'react'
import { ShopContext } from '../context/ShopContext';
import Title from './Title';
import ProductItem from './ProductItem';



const RelatedProducts = ({ category, subCategory }) => {
    const { products } = useContext(ShopContext);
    const [related, setRelated] = useState([]);

    useEffect(() => {
        setRelated(
            products.filter(
                (item) => item.category === category && item.subCategory === subCategory
            )
        );
    }, [products, category, subCategory]);

  return (
    <div className="my-24 text-2xl">
        <Title text1={'Related'} text2={'Products'}/>

        <div className="flex gap-4 overflow-x-auto overflow-y-hidden pb-4 hide-scrollbar">
            {related.map((item, index) => {
            return (
                <div key={item._id ?? index} className="w-[45%] shrink-0 sm:w-[30%] md:w-[24%] lg:w-[19%]">
                    <ProductItem id={item._id} image={item.image} name={item.name} price={item.price} />
                </div>
            );
            })}
        </div>
        
    </div>
  )
}

export default RelatedProducts;