import React from 'react'

function Footer1() {
  return (
    <>
   

<div className='bg-purple-900  text-center justify-center sticky bottom-0  '>
        <div className='text flex  text-center justify-center gap-4 '>
            <h1 className='text-center justify-center mt-3'>get a</h1>
            <div className="dropdown dropdown-top">
  <div tabIndex={0} role="button" className="btn m-1">Daily</div>
  <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a>Item 1</a></li>
    <li><a>Item 2</a></li>
  </ul>
</div>
<h1 className='mt-3'>update of all new jobs</h1>
<div className="dropdown dropdown-top">
  <div tabIndex={0} role="button" className="btn m-1"> Domain</div>
  <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm">
    <li><a>Item 1</a></li>
    <li><a>Item 2</a></li>
  </ul>
</div>
<h1 className='text-center  mt-3'>at</h1>

<label className="input validator mt-1">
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
  <input type="email" placeholder="enter email address" required />
</label>
<div className="validator-hint hidden">Enter valid email address</div>

<h1 className='mt-3'>subsciption</h1>
        </div>
    </div>

    


    <footer class="w-full bg-gray-900 text-white py-10">
  <div class="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-6 px-4">
    
    <div>
      <h2 class="font-bold text-lg mb-2">Company</h2>
      <ul class="space-y-1">
        <li>About</li>
        <li>Careers</li>
        <li>Contact</li>
      </ul>
    </div>

    <div>
      <h2 class="font-bold text-lg mb-2">Support</h2>
      <ul class="space-y-1">
        <li>Help Center</li>
        <li>FAQ</li>
        <li>Privacy Policy</li>
      </ul>
    </div>

    <div>
      <h2 class="font-bold text-lg mb-2">Follow Us</h2>
      <ul class="space-y-1">
        <li>Facebook</li>
        <li>Instagram</li>
        <li>Twitter</li>
      </ul>
    </div>

  </div>
</footer>

        
    </>
  )
}

export default Footer1
