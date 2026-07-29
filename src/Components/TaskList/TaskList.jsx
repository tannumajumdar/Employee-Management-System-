import React from 'react'
import AcceptTask from './AcceptTask';
import NewTask from './NewTask';
import CompleteTask from './CompleteTask';
import FailedTask from './FailedTask';

const TaskList = ({data}) => {
  console.log(data);
  return (
    <div id='tasklist' className='h-[55%] overflow-x-auto flex items-center justify-start gap-5 flex-nowrap w-full  mt-10 rounded-xl p-5'>
        {data.tasks.map((task) => {
            if(task.active){
                return <AcceptTask key={task.id} data={task} />;
            }
            else if(task.completed){
                return <CompleteTask key={task.id} data={task} />;
            }
            else if(task.failed){
                return <FailedTask key={task.id} data={task} />;
            }
            else{
                return <NewTask key={task.id} data={task} />;
            }
        })}
    </div>
  )
}
export default TaskList