import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div className='py-4 px-10 text-lg font-semibold'>
      <nav className='flex items-center justify-between'>
        <div className='flex gap-32'>
        <div>
          Logo
        </div>
        <div className='hidden sm:block'>
         <ul className='list-none flex gap-10'>
          <li className='cursor-pointer hover:scale-110 transition-all '><Link to='/'>Home</Link></li>
          <li className='cursor-pointer hover:scale-110 transition-all '><Link to='/about'>About</Link></li>
          <li className='cursor-pointer hover:scale-110 transition-all '><Link to='/dashboard'>Dashboard</Link></li>
         </ul>
        </div>
        </div>
       <div className='flex gap-3'>
        <button className='border-1 border-[#2a8e9e] px-5 py-2 rounded-2xl flex justify-center items-center cursor-pointer '><Link to='/login'>Login</Link></button>
        <button className='bg-[#2a8e9e] text-white border-1 border-[#2a8e9e] px-5 py-2 rounded-2xl flex justify-center items-center cursor-pointer '><Link to='/signup'>Sign up</Link></button>
       </div>

      </nav>
    </div>
  )
}

export default Navbar
