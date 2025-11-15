import React from 'react'
import { Link } from 'react-router-dom'
import { useForm } from "react-hook-form"
function Signup1() {

  const {
      register,
      handleSubmit,

      formState: { errors },
    } = useForm();
    const onSubmit = (data) =>  
      console.log(data)

  return (
    <>
      <div className='flex justify-center mt-32'>
        <div id="my_modal_1" className="border border-gray-300 rounded-xl p-6 shadow-lg bg-white relative w-96">
          <form onSubmit={handleSubmit(onSubmit)}>
          <div className="">
            <h3 className="text-xm text-center text-gray-600 mb-0">Signup</h3>

            <div className="mt-4 space-y-2">
              <label className="block text-left text-gray-600">Email Id
                *</label>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
               {...register("email", { required: true })}
              />
              {errors.email && <span className='text-red-500'>This field is required</span>}
            </div>


            <div className="mt-4 space-y-2">
              <label className="block text-left text-gray-600">Password
                *</label>
              <input
                type="text"
                placeholder="Enter your password"
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
               {...register("password", { required: true })}
              />
              {errors.password && <span className='text-red-500'>This field is required</span>}
            </div>

            <div className="mt-4 space-y-2">
              <label className="block text-left text-gray-600">Confirm new password
                *</label>
              <input
                type="text"
                placeholder="confirm password"
                className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
               {...register("confirmpassword", { required: true })}
              />
              {errors.confirmpassword && <span className='text-red-500'>This field is required</span>}
            </div>


            <div className='flex flex-row gap-3 mt-4 '>
              <input
                type="checkbox"
                className="appearance-none w-5 h-5 border-2 border-gray-400 rounded-md checked:bg-blue-600 checked:before:content-['✓'] checked:before:text-white checked:before:flex checked:before:items-center checked:before:justify-center"
              />
              <p className='text-gray-500'>I consent to receive job alerts and other notifications.</p>
            </div>


            <div className='flex justify-center items-center '>
              <button className="btn bg-gray-500 text-black w-60 mt-4 flex justify-center">create Account</button>
            </div>



          </div>
          </form>
        </div>

      </div>

      <div className='flex justify-center items-center gap-2'>
        <p>Already have an account?</p>
        <span className='text-blue-900 underline' onClick={() => document.getElementById('my_modal_1').showModal()}><Link to="/login2">Log in</Link></span>

      </div>
    </>
  )
}

export default Signup1
