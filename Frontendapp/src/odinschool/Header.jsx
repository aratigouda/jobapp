import React from 'react'

function Header() {
    const navItem = ( <>
         <li className='text-blue-500 font-bold underline underline-offset-8  decoration-2 text-lg'><a href='/'>Find Jobs(10)</a></li>
        <li className='text-gray-500 mt-1'><a href='/course'>Browse Companies</a></li>
        </>
    )
  return (
    <>
    <div className='w-screen   fixed bg-red-300 z-50 right-0  left-0 bg-red-400  top-0 '>
        <div className="navbar bg-base-100 shadow-sm  bg-red-400 w-screen mx-auto md:px-20 px-4 w-96 h-20 mt-1">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {navItem}
      </ul>
    </div>
    <a className="btn btn-ghost text-xl text-blue-600">OdinSchool</a>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {navItem}
    </ul>
  </div>
  
</div>
    </div>
    </>
  )
}

export default Header
