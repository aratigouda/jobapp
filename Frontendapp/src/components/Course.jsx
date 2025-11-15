import React from 'react'
import list from '../../public/list.json'
import Card from './Card'
import { Link } from 'react-router-dom'
function Course() {
  return (
    <>
    <div className='max-w-screen-2xl mx-auto md:px-19 px-4'>
<div className='mt-28 item-center juctify-center text-center'>
    <h1 className='text-2xl font-semibold md:text-4xl'>we're delighted to have you{" "}
        <span className='text-pink-500'>here! :)</span> </h1>

        <p className='mt-15'>Lorem ipsum dolor sit amet consectetur, adipisicing elit.
             Ratione sapiente doloremque molestias perferendis magnam,
              nulla facere, mollitia corporis voluptatibus, eius amet suscipit voluptas
               ullam accusamus recusandae debitis delectus obcaecati numquam quod atque totam. 
               Eum fuga neque magnam quas repellendus quasi accusamus, omnis voluptatibus nostrum, 
               officiis nulla inventore labore vero beatae voluptate quos voluptatem hic nihil numquam fugit asperiores? Fuga, error.</p>

           <Link to="/">
            <button className='bg-pink-500 text-white px-4 py-2 mt-10 rounded-md hover:bg-pink-700 duration-200'>back</button>
           </Link> 
</div>

<div className='mt-6 grid grid-cols-1 md:grid-cols-3'>
    {
list.map((item) => (
    <Card item={item} key={item.id}/>
))
    }
</div>
    </div>
    </>
  )
}

export default Course
