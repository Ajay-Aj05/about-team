import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import team from './image/team2.jpg'
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons';
import { faPhone } from '@fortawesome/free-solid-svg-icons';

function App() {
  const [count, setCount] = useState(0)

  return (
      <div className='h-screen bg-bubble-image bg-cover mx-7'>
        <div className='flex justify-center items-center'>
          <div className="flex justify-center items-center w-1/2 h-screen  relative left-11">
            <img className='h-screen rounded-full object-cover aspect-square' src={team} alt="" />
          </div>
          <div className='flex p-5 flex-col justify-center items-center w-1/2 h-screen backdrop-blur-xl bg-blue-200/20 shadow-lg rounded-full relative right-11'>
            <h1 className='text-orange-600 text-3xl flex justify-center items-center font-bold mb-4'>Who We are?</h1>
            <p className='text-center text-[20px]'>welcome to <b>City Wash</b> your trusted laundry partner in town.</p>
            <p className='text-center text-[20px] mb-4'>we are here to make laundry day simple , convenient , and worthy free.</p>
            <p className='text-center text-[20px]'>founded with a mission to bring professional care to everyday clothing. city wash combines modern technology with expert handling to deliver premium laundry services right to your doorstep.</p>

          </div>
        </div>
         <div className='absolute bottom-6 right-6 border rounded-full p-2 text-2xl bg-whatsapp text-white bg-green-700 border-none'>
        <FontAwesomeIcon icon={faWhatsapp} />
      </div>
  
      <div className='absolute bottom-6 left-6 border rounded-full p-2 text-2xl bg-blue-700 text-white border-none'>
            <FontAwesomeIcon icon={faPhone} />
      </div>
      </div>
  )
}

export default App
