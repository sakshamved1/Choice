import React from 'react'
import { assets } from '../assets/assets';

const OurPolicy = () => {
  return (
    <div className='flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 py-6 my-4 '>
        <div className="">
            <img src={assets.exchange_icon} alt="" className='w-12 m-auto mb-5' />
            <p className='text-xl font-extrabolds text-center'>Free Shipping</p>
            <p className='text-xs text-center'>On all orders over $100</p>
        </div>
        <div className="">
            <img src={assets.quality_icon} alt="" className='w-12 m-auto mb-5' />
            <p className='text-xl font-extrabolds text-center'>7 Days return</p>
            <p className='text-xs text-center'>Easy return for all Customers</p>
        </div>
        <div className="">
            <img src={assets.support_img} alt="" className='w-12 m-auto mb-5' />
            <p className='text-xl font-extrabolds text-center'>24/7 Support</p>
            <p className='text-xs text-center'>Always here to help you</p>
        </div>

        
    </div>
  )                
}



export default OurPolicy;