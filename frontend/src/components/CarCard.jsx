import React from 'react'
import { dummyCarData } from '../assets/assets'
import { LuUsers } from "react-icons/lu";
import { TbCar } from "react-icons/tb";
import { TbGasStation } from "react-icons/tb";
import { LuMapPin } from "react-icons/lu";

const CarCard = () => {
  return (
    <div className=''>
      <div className='grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4'>
        {dummyCarData.map((car, index) => {
          return <div key={index}>
            <div className='flex group border-white flex-col shadow-md bg-white rounded-md w-full hover:-translate-y-1 hover:border-brandblue hover:shadow-lg cursor-pointer transition-transform duration-300'>
              <div className='h-48 w-full overflow-hidden rounded-t-md'>
                <img
                  src={car.image}
                  alt=""
                  className='h-full w-full object-cover'
                />
              </div>
              <div className='p-4 flex flex-col gap-2'>
                <div className='flex justify-between items-center'>
                  <div className='font-semibold'>{car.brand} {car.model}</div>
                  <div className='text-brandblue'>{car.category} {car.year}</div>
                </div>
                <div className='w-full text-[14px] grid grid-cols-2 text-gray-500 bg-gray-100 group-hover:text-brandblue group-hover:bg-blue-100 group-hover:border-brandblue px-4 py-2 border border-gray-300 border-dashed rounded-md'>
                  <div className='flex items-center gap-2'><LuUsers size={16} /> <span>Seats</span></div>
                  <div className='flex items-center gap-2'><TbGasStation size={16} /> <span>Gasoline</span></div>
                  <div className='flex items-center gap-2'><TbCar size={16} /> <span>Automatic</span></div>
                  <div className='flex items-center gap-2'><LuMapPin size={16} /> <span>Kakamega</span></div>
                </div>
              </div>
            </div>
          </div>
        })}
      </div>
    </div>
  )
}

export default CarCard