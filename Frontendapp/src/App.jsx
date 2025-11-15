// import React from 'react'
// import Home from './home/Home'
// import Course from './components/Course'
// import { Route, Routes } from 'react-router-dom'
// import Courses from './courses/Courses'
// import Signup from './components/Signup'

// //import Card from './components/Card'

// function App() {
//   return (
//    <>
//    <div className='dark:bg-yellow-900 dark:text-white'>
//     <Routes>
//     <Route path='/' element={<Home/>}/>
//     <Route path='/course' element={<Courses/>}/>
//     <Route path='/signup' element={<Signup/>}/>
//    </Routes>
   
//    </div>
//    </>
//   )
// }

// export default App



//  odinschool work here

import React from 'react'
import Header from './odinschool/Header'
import Banner1 from './odinschool/Banner1'
import Employer from './odinschool/Employer'
import { Route, Routes } from 'react-router-dom'
import Home1 from './home1/Home1'
import Login1 from './odinschool/Login1'
import Login2 from './odinschool/Login2'
import Signup1 from './odinschool/Signup1'

function App() {
  return (
    <>
    <div>
      {/* <Header/>
      <Banner1/>
      <Employer/> */}
      <Routes>
        <Route path='/' element={<Home1/>}/>
       <Route path='/login1' element={<Login1/>}/>
       <Route path='/login2' element={<Login2/>}/>
       <Route path='/signup1' element={<Signup1/>}/>
       
      </Routes>
    </div>
    </>
  )
}

export default App

