// import React from 'react'

// function Employer() {
//   return (
//     <>
//     <div>
//         <div><div className="card bg-primary text-primary-content w-96">
//   <div className="card-body">
//     <h2 className="card-title">Card title!</h2>
//     <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
//     <div className="card-actions justify-end">
//       <button className="btn">Buy Now</button>
//     </div>
//   </div>
// </div></div>

// {/* right */}
//         <div>
//             <div className="card bg-primary text-primary-content w-96">
//   <div className="card-body">
//     <h2 className="card-title">Card title!</h2>
//     <p>A card component has a figure, a body part, and inside body there are title and actions parts</p>
//     <div className="card-actions justify-end">
//       <button className="btn">Buy Now</button>
//     </div>
//   </div>
// </div>
//         </div>
//     </div>
//     </>
//   )
// }

// export default Employer



import React from 'react'
import { Link } from 'react-router-dom'
import Cards from './Cards'
import list1 from '../../public/list1.json'
function Employer() {
  const filterData1 = list1.filter((data => data.category === "free" ))
  return (
    <div className="max-w-screen-2xl mx-auto md:px-20 px-6 my-10 bg-blue-900 h-[180vh] ">
      <div className="flex flex-col md:flex-row justify-around items-center mt-0 ">
        
        {/* Left Card */}
        <div className="card bg-white text-primary-content  mt-2 ">
          <div className="card-body ">
            <h2 className="card-title text-black text-2xl ">Employer</h2>
            <p className='text-gray-900'>
              Reach more job seekers and close positions faster
            </p>
            <div className="card-actions justify-end">
              <button className="btn border border-blue-500 text-blue-900 font-bold w-20 hover:bg-pink-700" onClick={() => document.getElementById('my_modal_3').showModal()}><Link to="/login1">Login</Link></button>
              
            </div>
          </div>
        </div>

        {/* Right Card */}
        <div className="card bg-white text-primary-content mt-2  ">
          <div className="card-body">
            <h2 className="card-title text-black text-2xl">Candidate</h2>
            <p className='text-gray-900'>
              Please do not create an account yourself. Odin will do it.
            </p>
            <div className="card-actions justify-end">
              
              <button className="btn border border-blue-500 bg-blue-900 text-white font-bolf w-20 ">Signup</button>
              <button className="btn border border-blue-500 text-blue-900 font-bold w-20 hover:bg-pink-700" onClick={() => document.getElementById('my_modal_3').showModal()}><Link to="/login2">Login</Link></button>
            </div>
          </div>
        </div>
</div>

      {/* next */}
      <div className='flex flex-col md:flex-row  items-center  mt-6 ml-40 gap-2 sticky top-[100px] z-50 '>
        {/* search */}
        <label className="input w-[370px] bg-white text-black -ml-4 h-12">
  <svg className="h-[1em] opacity-50 text-black" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
    </g>
  </svg>
  <input type="search" required placeholder="Search"  />
</label>

{/* category  */}
 <details className="dropdown w-60 bg-white rounded">
  <summary className="btn m-1 bg-white text-black">Category</summary>
  
    <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm bg-white">
    <li className='text-black hover:bg-gray-300'><a>It& Information Security</a></li>
    
  </ul>
  
</details>

{/* location */}
 <details className="dropdown w-60 bg-white rounded">
  <summary className="btn m-1 bg-white text-black ">Location</summary>
  <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm bg-white">
    <li className='text-black hover:bg-gray-300'><a>Banglore</a></li>
  
    <li className='text-black hover:bg-gray-300'><a>Remote Work</a></li>
    <li className='text-black hover:bg-gray-300'><a>Noida</a></li>
    
    </ul>
</details> 




{/* job type */}
<details className="dropdown w-48 bg-white text-center rounded">
  <summary className="btn m-1 bg-white text-black text-center">Job Type</summary>
  <ul className="menu dropdown-content bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a>Item 1</a></li>
    <li><a>Item 2</a></li>
  </ul>
</details>

      </div>

{/* list */}
<div className='max-w-screen-2xl mx-auto md:px-20 px-4  h-40 mt-4  '>

 
  { filterData1.map((item) => (
            <Cards item={item} key={item.id}/>
        ))}
 
</div>
    </div>

    
    
  )
}

export default Employer
