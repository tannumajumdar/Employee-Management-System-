import React from 'react'
import { setLocalStorage } from '../../Utils/LocalStorage'

const Header = ({data}) => {
  console.log({firstName: data?.firstName})
  



  const LogOutUser = () => {
    localStorage.setItem('loggedInUser', null);
    setLocalStorage();
     window.location.reload();
  }
  
  return (
    <div className='flex items-end justify-between'>
        <h1 className='text-2xl text-black font-medium'>Hey <br/><span className='text-emerald-500 text-3xl font-semibold'>{data?.firstName}</span></h1>
        <button onClick={LogOutUser} className='bg-emerald-500 text-white px-4 py-2 rounded-md'>Log Out</button>
    </div>
  )
}

export default Header