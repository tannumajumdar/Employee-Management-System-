import React from 'react'

const FailedTask = ({ data }) => {
    console.log();
  return (
    <div className='flex-shrink-0 h-full w-[450px] p-5 bg-yellow-400 rounded-xl'>
      <div className='flex justify-between items-center mb-5'>
        <h3 className='bg-red-600 text-sm px-3 py-1 rounded-md'>{data.category}</h3>
        <h4 className='text-sm'>{data.date}</h4>
      </div>
      <h2 className='text-lg font-semibold mt-5'>{data.title}</h2>
      <p className='text-sm mt-2'>{data.description}</p>
      <div className='flex justify-between mt-4'>
        <button className='bg-emerald-500 text-white px-4 py-2 rounded-md'>Failed</button>
    
      </div>
    </div>
  )
}

export default FailedTask