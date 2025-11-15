import React from 'react'
import { Link } from 'react-router-dom'
//import  { useState } from "react";
import { useForm } from "react-hook-form"
function Login2() {

 const {
    register,
    handleSubmit,
    
    formState: { errors },
  } = useForm();
  const onSubmit = (data) =>  
    console.log(data)
  


  return (
    <>
    <div className='flex justify-center mt-32 '>
        <div id="my_modal_3" className="border border-gray-300 rounded-xl p-6 shadow-lg bg-white relative w-96">
           <form onSubmit={handleSubmit(onSubmit)}>
  <div className="">
    
      {/* if there is a button in form, it will close the modal */}
      <button className="btn btn-sm btn-circle bg-pink-300 text-black hover:bg-pink-500 absolute right-0 top-0"><Link to="/">✕</Link></button>
    
    <h1 className="text-xm text-center text-gray-600 mb-0">LOGIN</h1>
    
  </div>

{/* email */}
  <div className="mt-4 space-y-2">
            <label className="block text-left text-gray-600">Email
*</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
              //onChange={(e) => setEmail(e.target.value)}
              {...register("email", { required: true })}
            />
           {errors.email && <span className='text-red-500'>This field is required</span>}
          </div>


{/* password */}
          <div className="mt-4 space-y-2">
            <label className="block text-left text-gray-600">Password
*</label>
            <input 
              type="text" 
              placeholder="Enter your password" 
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
             // onChange={(e) => setPass(e.target.value)}
             {...register("password", { required: true })}
            />
            {errors.password && <span className='text-red-500'>This field is required</span>}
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

          <div className='flex justify-center items-center '>
            <button type='submit' className="btn bg-gray-500 text-black w-20 mt-4 flex justify-center" >Login</button>
          </div>
          </form>
</div>
    </div>

    <div className='flex justify-center items-center gap-2'>
        <p>Don’t have an account?</p>
        <span className='text-blue-900 underline' ><Link to="/signup1">Sign up</Link></span>
    </div>
    
    </>
  )
}

export default Login2
//onClick={()=>document.getElementById('my_modal_1').showModal()}















