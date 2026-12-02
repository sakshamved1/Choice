import React, { useContext } from 'react'
import { ShopContext } from '../context/ShopContext';
import { Link } from 'react-router-dom';

const ProductItem = ({id, image, name, price}) => {

    const {currency_symbol} = useContext(ShopContext);


  return (
    <Link className='text-gray-600 cursor-pointer' to={`/product/${id}`}>
        <div className="background:cover">
            <img src={image[0]} alt="product-image" className='hover:scale-3d transition ease-in-out' />
        </div>
        <p className='text-sm my-px'>{name}</p>
        <p>{currency_symbol}{price}</p>
    </Link>
  )
}

export default ProductItem;