import React from 'react'
import { Link } from 'react-router-dom'

function Login() {
  return (
    <div>
      <dialog id="my_modal_3" className="modal ">
  <div className="modal-box w-96">
    <form method="dialog">
      {/* if there is a button in form, it will close the modal */}
      <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
    </form>
    <h3 className="font-bold text-lg">Login</h3>
    {/* email */}
    <div className='mt-4 space-y-3'>
        <span>Email</span>
        <br/>
        <input type='email' placeholder='enter your email' className='w-80 border rounded-md  px-3 py-1'/>
    </div>
{/* password */}
<div className='mt-4 space-y-3'>
        <span>Password</span>
        <br/>
        <input type='text' placeholder='enter your Password' className='w-80 border rounded-md  px-3 py-1'/>
    </div>
    {/* button */}
    <div className='flex justify-around mt-4 '>
        <button className='bg-pink-500 rounded-md px-3 py-1 hover:bg-pink-700 duration-300'>Login</button>
        <p>not register <Link to="/signup" className='underline text-blue-500'>signup</Link></p>
    </div>
  </div>
</dialog>
    </div>
  )
}

export default Login
