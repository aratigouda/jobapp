// import React from 'react'

// function Signup() {
//   return (
//    <>
//    <div>
//     <div id="my_modal_3" className="">
//   <div className="">
//     <form method="dialog">
//       {/* if there is a button in form, it will close the modal */}
//       <button className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</button>
//     </form>
//     <h3 className="font-bold text-lg">Hello!</h3>
//     <p className="py-4">Press ESC key or click on ✕ button to close</p>
//   </div>
// </div>
//    </div>
//    </>
//   )
// }

// export default Signup



import React from 'react'
import { Link } from 'react-router-dom'

function Signup() {
  return (
    <>
      <div className="flex justify-center mt-10">
        <div id="my_modal_3" className="border border-gray-300 rounded-xl p-6 shadow-lg bg-white relative w-96">
          
          {/* Close Button */}
          <form method="dialog">
            <button className="btn btn-sm btn-circle bg-pink-300 text-black hover:bg-pink-500 absolute right-2 top-2">✕</button>
          </form>
          
          {/* Title */}
          <h3 className="font-bold text-xl text-center text-pink-300 mb-4">Signup</h3>
          
          {/* Full Name */}
          <div className="mt-4 space-y-2">
            <label className="block text-left text-gray-600">Full Name</label>
            <input 
              type="text" 
              placeholder="Enter your full name" 
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          {/* Email */}
          <div className="mt-4 space-y-2">
            <label className="block text-left text-gray-600">Email</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          {/* Password */}
          <div className="mt-4 space-y-2">
            <label className="block text-left text-gray-600">Password</label>
            <input 
              type="password" 
              placeholder="Enter your password" 
              className="w-full border rounded-md px-3 py-2 focus:outline-none focus:ring-2 focus:ring-pink-400"
            />
          </div>

          {/* Button */}
          <div className="mt-6 flex justify-center">
            <Link to="/" className="bg-pink-500 text-white rounded-md px-5 py-2 hover:bg-pink-600 duration-300">
              Login
            </Link>
          </div>
        </div>
      </div>
    </>
  )
}

export default Signup
