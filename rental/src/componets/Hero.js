import React from 'react'
import { assets} from '../assets/assets'
import { useState ,useEffect} from 'react'
import {useAppContext} from '../Context/AppContext'


const Hero = () => {
    const [pickupLocation, setPickupLocation] = useState('')
    const [cars, setCars] = useState([]);
    const [locations, setLocations] = useState([]);
    const {pickupDate,setPickupDate,returnDate,setReturnDate,navigate,axios}=useAppContext()
    const handleSearch=(e)=>{
        e.preventDefault();
        navigate('/cars?pickupLocation='+pickupLocation+'&pickupDate='+pickupDate+'&returnDate='+returnDate)
    }

    useEffect(() => {
    axios.get("api/user/cars")
      .then(res => {
        console.log(res.data)
        setCars(res.data);

        
        // Extract unique locations
        const uniqueLocations = [
            ...new Set(res.data.cars.map(car => car.location))
            ];


        setLocations(uniqueLocations);
      })
      .catch(err => console.log(err));
  }, []);



  return (
    <div className="\h-screen flex flex-col items-center justify-center gap-14 bg-[#F1F5F9] text-center" >
        <h1 className='text-4xl md:text-5xl font-semibold'>cars on rent</h1>
        <form onSubmit={handleSearch} className=' flex h-13 flex-col md:flex-row items-start md:items-center justify-between p-6 rounded-lg md:rounded-full  max-w-400 md:max-w-200 bg-white shadow-[0px,8px,20px,rgba(0,0,0,0,1)]'> 
            <div className='w-full  flex flex-col md:flex-row items-start md:items-center gap-10 min-md:ml-8'>
                <div className='flex flex-col items-start gap-1'>
                    <select required value={pickupLocation} onChange={e=>setPickupLocation(e.target.value)} >
                     <option value="">Pickup Location</option>
                     {locations.map((loc,index)=>(
                        <option value={loc} key={loc}>{loc}</option>
                     ))}
                    </select>
                    <p className='px-1 text-sm text-gray-500' >{pickupLocation ? ` ${pickupLocation}` : "Please Select location"}</p>
                </div>
                <div className='flex flex-col items-start gap-1'>
                    <label className='px-1 text-sm text-gray-500' >Select Pickup Date</label>
                    <input type="date"  value={pickupDate} onChange={e=>setPickupDate(e.target.value)}   min={new Date().toISOString().split('T')[0]} required className='cursor-pointer' />
                    
                </div>
                <div className='flex flex-col items-start gap-1'>
                    <label className='px-1 text-sm text-gray-500' >Select Return Date</label>
                    <input type="date" value={returnDate} onChange={e=>setReturnDate(e.target.value)}min={new Date().toISOString().split('T')[0]} required className='cursor-pointer' />
                    
                </div>
                
            
            </div>
            <button className='flex items-center gap-2 px-7 py-3 max-sm:mt-4  bg-[#2563EB] hover:bg-[#1F58D8] transition-all text-white  rounded-full cursor-pointer' >
                    <img src={assets.search_icon} alt="search icon" className='brightness-600 ' />
                    Search
                    
                </button>
            
        </form>
        <img src={assets.main_car} alt="car" className='w-full max-h-74' />
    </div>
  )
}

export default Hero
