
import React from 'react'
import another from '../assets/images/Another.jpg'

export default function Another() {
  return (
    <section>
      <div className='h-100 relative justify-inbetween justify-center items-center flex'>
        <div className= 'w-100 px-5' >
          <div>
            <h1 className='text-2xl/12 font-semibold'>
            
              We are FNC
            </h1>
            <hr className='border-green-400 border-4 w-15 rounded' />
            Lorem ipsum dolor sit, amet consectetur adipisicing elit.
              <br /> Commodi enim, excepturi
            <div className=" flex gap-3 items-center mt-5">
            <div className=" bg-green-400 text-sm rounded-full uppercase px-10 py-3 :hover cursor-pointer">
               read more
              </div>
            </div>
          </div>
          
        </div>
        <div className='w-100 px-5'>
         <img src={another} alt="Another Image" />
        
          <div>1</div>
              <div>2</div></div> 


              <div >

              </div>
       
      </div>
    </section>
  )
}

