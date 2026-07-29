import React, { useState, useContext } from 'react'
import { AuthContext } from '../Context/AuthProvider'

const CreateTask = () => {
    // 1. State for Form Inputs
    const [taskTitle, setTaskTitle] = useState('')
    const [taskDescription, setTaskDescription] = useState('')
    const [taskDate, setTaskDate] = useState('')
    const [assignTo, setAssignTo] = useState('')
    const [category, setCategory] = useState('')

    // 2. Access userData and setUserData from Context
    const { userData, setUserData } = useContext(AuthContext)

    const submitHandler = (e) => {
        e.preventDefault()
        console.log("Task Created")

        // 3. Create the new Task Object
        const newTask = {
            taskTitle,
            taskDescription,
            taskDate,
            category,
            active: false,
            newTask: true,
            failed: false,
            completed: false
        }

        // 4. Update the Data
        // We create a copy of the employees array to modify it
        const updatedEmployees = userData.employees.map((emp) => {
            // Find the employee who was assigned the task
            if (emp.email === assignTo) {
                return {
                    ...emp,
                    tasks: [...(emp.tasks || []), newTask] // Add new task to their list
                }
            }
            return emp // Return others unchanged
        })

        // 5. Update Context State
        setUserData({
            ...userData,
            employees: updatedEmployees
        })

        // 6. Update LocalStorage so data persists after refresh
        // NOTE: Ensure 'employees' matches the key used in your getLocalStorage utility
        localStorage.setItem('employees', JSON.stringify(updatedEmployees))

        // 7. Reset Form
        setTaskTitle('')
        setTaskDescription('')
        setTaskDate('')
        setAssignTo('')
        setCategory('')
        
        alert('Task Assigned Successfully!')
    }

    return (
        <div className='p-5 bg-[#1c1c1c] mt-7 rounded'>
            <form onSubmit={(e)=>{
                submitHandler(e)
            }} className='flex flex-wrap w-full items-start justify-between'>
                
                {/* Left Column: Task Details */}
                <div className='w-1/2'>
                    <div>
                        <h3 className='text-sm text-gray-400 mb-0.5'>Task Title</h3>
                        <input 
                            value={taskTitle}
                            onChange={(e) => setTaskTitle(e.target.value)}
                            className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-[#2d2d2d] text-white border-gray-400 border mb-4' 
                            type="text" 
                            placeholder='Make a UI design' 
                        />
                    </div>

                    <div>
                        <h3 className='text-sm text-gray-400 mb-0.5'>Date</h3>
                        <input 
                            value={taskDate}
                            onChange={(e) => setTaskDate(e.target.value)}
                            className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-[#2d2d2d] text-white border-gray-400 border mb-4' 
                            type="date" 
                        />
                    </div>

                    <div>
                        <h3 className='text-sm text-gray-400 mb-0.5'>Assign To</h3>
                        <select 
                            value={assignTo}
                            onChange={(e) => setAssignTo(e.target.value)}
                            className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-[#2d2d2d] text-white border-gray-400 border mb-4'
                        >
                            <option value="">Select Employee</option>
                            {userData?.employees?.map((emp) => (
                                <option key={emp.email} value={emp.email}>{emp.firstName} {emp.ID}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <h3 className='text-sm text-gray-400 mb-0.5'>Category</h3>
                        <input 
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className='text-sm py-1 px-2 w-4/5 rounded outline-none bg-[#2d2d2d] text-white border-gray-400 border mb-4' 
                            type="text" 
                            placeholder='Design, Dev, etc.' 
                        />
                    </div>
                </div>

                {/* Right Column: Description & Submit */}
                <div className='w-2/5 flex flex-col items-start'>
                    <h3 className='text-sm text-gray-400 mb-0.5'>Description</h3>
                    <textarea 
                        value={taskDescription}
                        onChange={(e) => setTaskDescription(e.target.value)}
                        className='w-full h-44 text-sm py-2 px-4 rounded outline-none bg-[#2d2d2d] text-white border-gray-400 border' 
                    ></textarea>
                    
                    <button className='bg-emerald-500 py-3 hover:bg-emerald-600 px-5 rounded text-sm mt-4 w-full text-white'>
                        Create Task
                    </button>
                </div>

            </form>
        </div>
    )
}

export default CreateTask