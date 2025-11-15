import React from 'react'

function Banner() {
  return (
    <>
    <div className="max-width-screen-2xl max-auto md:px-20 px-4 flex flex-col md:flex-row my-10">
        <div className='w-full w-1/2 mt-12 md:mt-32'>
        <div className='space-y-12'>
            <h1 className='text-4xl font-bold'>hello, welcomes hero to learn
            somthing{" "} <span className='text-pink-500'>new everyday!!!</span>
        </h1>
        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusantium, molestiae. Eum, quibusdam ea. Aspernatur facilis reiciendis quis repellendus impedit ex unde autem pariatur corporis nesciunt exercitationem beatae cum est perferendis neque amet ad rem illum repudiandae porro saepe necessitatibus odit, assumenda provident? Mollitia, totam magnam officiis sunt ab quisquam! Aspernatur hic doloremque nemo ullam enim assumenda neque illum ex, reprehenderit impedit eveniet voluptatum minus accusamus corrupti temporibus inventore? Minima, accusantium ipsum atque ut suscipit commodi voluptas ab, doloribus ad, asperiores repudiandae! Exercitationem dolore delectus et voluptatibus veritatis voluptas neque, consectetur iste eaque optio, modi assumenda, est dolores possimus accusantium eos.</p>
        
        <label className="input validator">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <rect width="20" height="16" x="2" y="4" rx="2"></rect>
      <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"></path>
    </g>
  </svg>
  <input type="email" placeholder="mail@site.com" required />
</label>
<div className="validator-hint hidden">Enter valid email address</div>
        
        
        </div>
        <button className="btn bg-pink-500 text-white p-4 mt-6 btn-active btn-secondary ">Secondary</button>
        </div>
        <div className='w-full w-1/2'>
        <img src=''/>
        </div>
    </div>
    </>
  )
}

export default Banner
