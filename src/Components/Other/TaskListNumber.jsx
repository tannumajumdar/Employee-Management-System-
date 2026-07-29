import React from 'react'

const TaskListNumber = ({data}) => {
  console.log(data);
  return (
    <div className='flex justify-between mt-10 gap-5 screen'>
        <div className='rounded-xl py-6 px-9 w-[45%] bg-red-500'>
            <h2 className='text-2xl font-semibold'>{data.taskNumbers.new}</h2>
            <h3 className='text-xl font-medium'>New Task</h3>
        </div>
        <div className='rounded-xl py-6 px-9 w-[45%] bg-blue-500'>
            <h2 className='text-2xl font-semibold'>{data.taskNumbers.completed}</h2>
            <h3 className='text-xl font-medium'>Completed Task</h3>
        </div>
        <div className='rounded-xl py-6 px-9 w-[45%] bg-green-500'>
            <h2 className='text-2xl font-semibold'>{data.taskNumbers.active}</h2>
            <h3 className='text-xl font-medium'>Accepted Task</h3>
        </div>
        <div className='rounded-xl py-6 px-9 w-[45%] bg-yellow-500'>
            <h2 className='text-2xl font-semibold'>{data.taskNumbers.failed}</h2>
            <h3 className='text-xl font-medium'>Failed Task</h3>
        </div>
    </div>
  )
}

export default TaskListNumber