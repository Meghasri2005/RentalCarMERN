import React from 'react'
import { assets } from '../assets/assets'
import Title from '../componets/Title'
import { useState,useEffect } from 'react'
import CarCard from '../componets/CarCard'
import { useSearchParams } from 'react-router-dom'
import {useAppContext} from '../Context/AppContext'
import {toast} from "react-hot-toast"

const Cars = ({car}) => {
  const [searchParams]=useSearchParams()

  const pickupLocation=searchParams.get('pickupLocation')
  const pickupDate=searchParams.get('pickupDate')
  const returnDate=searchParams.get('returnDate')
  
  const [input,setInput]=useState("");
  const {cars,axios}=useAppContext()


  const isSearchData=pickupLocation&&pickupDate&&returnDate;
  const [filteredCars,setFilteredCars]=useState([])
  


  const applyFilter=async ()=>{
    if(input === '')
    {
      setFilteredCars(cars)
      return null
    }

    const filtered=cars.slice().filter((car)=>{
      return car.brand.toLowerCase().includes(input.toLowerCase())
      ||car.model.toLowerCase().includes(input.toLowerCase())
      ||car.category.toLowerCase().includes(input.toLowerCase())
      ||car.transmission.toLowerCase().includes(input.toLowerCase())
    })
    setFilteredCars(filtered)
  }

  const searchCarAvailability=async ()=>{
    try{
      console.log(pickupLocation,pickupDate,returnDate);
      const {data}=await axios.post('/api/Booking/checkavailability',{location:pickupLocation,pickupDate,returnDate})
      console.log(data)

      if(data.success)
      {
        setFilteredCars(data.availablecars);
        if(data.availablecars.length===0)
        {
          toast('No cars are availiable')
        }
        return null
      }
    }
    catch(err)
    {
      toast.error(err.message)
    }

  }
  
  

  useEffect(()=>{
    isSearchData && searchCarAvailability()
  },[pickupLocation, pickupDate, returnDate])

  useEffect(()=>{
    cars.length>0 && !isSearchData && applyFilter()
  },[input, cars, isSearchData])
  return (
    <>
     <div className='flex flex-col items-center py-20 bg-[#F1F5F9] max-md:px-4'>
        <Title title="Available Cars" subtitle="Browse our selection of premium vehicles for your next adventure" />
        <div className='flex items-center bg-white px-4 mt-6 max-w-140 w-[800px] h-12 rounded-full shadow'>
            <img src={assets.search_icon} alt="search icon" className='w-4.5 h-4.5 mr-2'/>
            <input type='text' value={input} placeholder='Search by make,model or feature' className='w-full  h-full text-gray-500  outline-none' onChange={(e)=>setInput(e.target.value)} />
            <img src={assets.filter_icon} alt="filter icon"  className='w-4.5 h-4.5 mr-2'/>
        </div>
     </div>


     <div className='px-6 md:px-16 lg:px-24 xl:px-32 mt-10'>
          <p className='text-gray-500 xl:px-20 max-w-7xl mx-auto'>{filteredCars.length} cars available</p>
          <div className='grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-4 xl:px-20 max-w-7xl mx-auto'>{filteredCars.map((car, index) => {
            return <div key={index}>
              <CarCard car={car}/>

            </div>
            
          })}
          </div>
     </div>
    </>
  )
}

export default Cars
