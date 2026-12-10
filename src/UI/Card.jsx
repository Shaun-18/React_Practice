import React, { Component } from 'react'
import Another from '../assets/images/Another.jpg'
import BrainStorm from '../assets/images/BrainStorm.jpg'
import Button from './Button'

export default class Card extends Component {
  render() {
    return (
      <div className='h-100 flex gap-10 '>
        <div className='bg-gray-100 w-70 h-80 rounded-lg ml-5'>
          <div className='rounded-lg'>< img src={Another} alt="Another Image" /></div> 
          <div className='text-center text-2xl font-bold'><h1>Meetings</h1></div>
          <div className='text-center'><p>Join us for our weekly meetings!</p></div>
            <div className='flex justify-center items-center mt-5'><Button /></div>

        </div>

         <div className='bg-gray-100 w-70 h-80 rounded-lg'>
          <div className='rounded-lg'>< img src={BrainStorm} alt="BrainStorm Image" /></div> 
          <div className='text-center text-2xl font-bold'><h1>Brainstorming</h1></div>
          <div className='text-center'><p>Join us for our weekly brainstorming sessions!</p></div>
            <div className='flex justify-center items-center mt-5'><Button /></div>

        </div>
      </div>
    )
  }
}
