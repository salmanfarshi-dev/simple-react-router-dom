import React from 'react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
   <>

   <nav>

    <ul className='flex fixed top-0 left-0 w-full justify-between items-center bg-gray-300 py-5 lg:px-10 px-3'>
        <h1 className='lg:text-2xl text-sm  font-semibold font-serif'>Salman farshi</h1>

        <div className="flex gap-x-5">
            <li className="hover:text-blue-700 duration-300 text-sm lg:text-base"><Link to="/">Home</Link></li>
            <li className="hover:text-blue-700 duration-300 text-sm lg:text-base"><Link to="/Services">Services</Link></li>
            <li className="hover:text-blue-700 duration-300 text-sm lg:text-base"><Link to="/Blog">Blog</Link></li>
            <li className="hover:text-blue-700 duration-300 text-sm lg:text-base"><Link to="/About">About</Link></li>
            <li className="hover:text-blue-700 duration-300 text-sm lg:text-base"><Link to="/Contact">Contact</Link></li>
        </div>
    </ul>

   </nav>
   </>
  )
}

export default Navbar