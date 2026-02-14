import React from 'react'
import Navbar from './componets/Navbar'
import { useState } from 'react'
import { Routes, Route , useLocation } from 'react-router-dom';
import Home from './pages/Home';
import Cars from './pages/Cars';
import CarDetails from './pages/CarDetails';
import MyBookings from './pages/MyBookings';
import Footer from './pages/Footer';
import Layout from './pages/Owner/Layout';
import Dashboard from './pages/Owner/Dashboard';
import AddCar from './pages/Owner/AddCar';
import ManageCar from './pages/Owner/ManageCar';
import ManageBookings from './pages/Owner/ManageBookings';
import Login from './componets/Login';
import {Toaster } from 'react-hot-toast';
import {useAppContext} from './Context/AppContext'



const App = () => {
    const {showLogin}=useAppContext();
    const isOwner=useLocation().pathname.includes("dashboard");
  return (
   <>
   <Toaster/>
    {showLogin&& <Login />}
        
    {!isOwner && <Navbar />}

        <Routes>
            <Route path='/' element={<Home />} />
            <Route path='/cars' element={<Cars />} />
            <Route path='/car/:id' element={<CarDetails />} />
            <Route path='/Booking/user' element={<MyBookings />} />
            <Route path='/owner' element={<Layout/>}>
                <Route index element={<Dashboard/>}/>
                <Route path='addcar' element={<AddCar/>}/>
                <Route path='ownercars' element={<ManageCar/>}/>
                <Route path='bookings' element={<ManageBookings/>}/>

            </Route>
        </Routes>
    {!isOwner && <Footer/>}
    </>
  )
}

export default App
