import React from 'react'

const Title = ({text1, text2}) => {
  
  return (
    <div className='flex flex-col gap-2 items-center mb-3'>
        <p className='text-gray-500'>{text1} <span className='text-gray-700 font-medium'>{text2}</span> </p>
        <p className="w-12 sm:w-20 h-px sm:h-1 bg-gray-700" />
    </div>
  )
}

export default Title;