import React from 'react'
import { CiSearch } from 'react-icons/ci'
import CarCard from '../components/CarCard'

const Featured = ({ title }) => {
  return (
    <div className='bg-white py-8 '>
          <div className="container">
            <div className='flex flex-col space-y-8 justify-center items-center'>
              <h1>{title}</h1>
              <p>Explore our selection of premium vehicles available for your next adventure.</p>
              <div className='w-full'>
                <CarCard />
              </div>
            </div>
          </div>
        </div>
  )
}

export default Featured