import React from 'react'
import { Link } from 'react-router-dom'

function Login1() {
  return (
    <>
    <div className='flex justify-center mt-10'>
        <div id="my_modal_3" className="border border-gray-300 rounded-xl p-6 shadow-lg bg-white relative w-96">
  <div className="">
    <form method="dialog">
      {/* if there is a button in form, it will close the modal */}
      <button className="btn btn-sm btn-circle bg-pink-300 text-black hover:bg-pink-500 absolute right-0 top-0"><Link to="/">✕</Link></button>
    </form>
    <h1 className="font-bold text-xl text-center text-pink-300 mb-0">Login In to Your Employer Account</h1>
    <p className=" text-gray-500">Access your account and manage job postings</p>
  </div>

  <div className="mt-4 space-y-2">
            <label className="block text-left text-gray-600">Email
*</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <div className="mt-4 space-y-2">
            <label className="block text-left text-gray-600">Password
*</label>
            <input 
              type="text" 
              placeholder="Enter your password" 
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          <div className='flex flex-row justify-between mt-4'>
            <div className='flex gap-3 '>
            <input
    type="checkbox"
    className="appearance-none w-5 h-5 border-2 border-gray-400 rounded-md checked:bg-blue-600 checked:before:content-['✓'] checked:before:text-white checked:before:flex checked:before:items-center checked:before:justify-center"
  />
          <p className='text-gray-500'>Login with OTP</p>
          </div>
          <p className='text-gray-500'>Forgot Password</p>
          </div>

          <input type="text" placeholder="Get OTP" className="input input-neutral text-center mt-4" />
</div>
    </div>
    </>
  )
}

export default Login1
