import React from 'react'
import { CiSearch } from 'react-icons/ci'
import main_car from '../assets/main_car.png'

const Hero = ({ title }) => {
  return (
    <div className='bg-herobg '>
      <div className="container">
        <div className='flex flex-col space-y-8 md:space-y-16 justify-center items-center'>
          <h1>{title}</h1>
          <div className='bg-white flex space-y-4 md:space-y-0 flex-col md:flex-row items-center justify-between w-full p-8 md:py-3 rounded-md lg:rounded-full'>
            <div className='p-2 cursor-pointer rounded-md border md:border-0 border-gray-200 w-full'>Pick-up location</div>
            <div className='p-2 cursor-pointer rounded-md border md:border-0 border-gray-200 w-full'>Pick-up Date</div>
            <div className='p-2 cursor-pointer rounded-md border md:border-0 border-gray-200 w-full'>Return Date</div>
            <div className='cursor-pointer w-full md:w-fit'>
              <button className='px-4 py-2 md:py-4 w-full md:w-fit bg-brandblue text-white flex items-center gap-2 h-full rounded-md md:rounded-full'>
                <CiSearch /> Search
              </button>
            </div>
          </div>
        </div>
        <div className=''>
          <img src={main_car} alt="" />
        </div>
      </div>
    </div>
  )
}

export default Hero