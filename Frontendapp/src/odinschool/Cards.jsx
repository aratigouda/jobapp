import React from 'react'

function Cards({item}) {
  return (
    <>
    <div className='mt-4 '>
        <div className="card card-side bg-base-100 shadow-sm bg-yellow-400 mt-4 h-40 half width ">
  <figure>
    <img
      src={item.image} className='m-10 h-20 w-20 ronded'
      alt="Movie" />
  </figure>
  <div className="card-body">
    <h2 className="card-title text-black">{item.name}</h2>
    <p>Click the button to watch on Jetflix app.</p>
    <div className="card-actions justify-end">
      <button className="btn btn-primary bg-blue-900 w-20">Apply Now</button>
    </div>
  </div>
</div>
    </div>
    </>
  )
}

export default Cards
