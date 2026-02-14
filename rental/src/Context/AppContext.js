import {  createContext, useContext, useState } from "react";
import axios from 'axios';
import toast  from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import {useEffect} from 'react'
  
axios.defaults.baseURL="http://localhost:4000";

export const AppContext =createContext();

export const AppProvider=({children})=>{
    const navigate=useNavigate();
    const [token,setToken]=useState(null)
    const [user,setUser]=useState(null)
    const [isOwner,setIsOwner]=useState(false)
    const [showLogin,setShowLogin]=useState(false)
    const [pickupDate,setPickupDate]=useState('')
    const [returnDate,setReturnDate]=useState('')
    const [cars,setCars]=useState([])


    //Function to check if user is logged in 
    const fetchUser=async ()=>{
        try{
            const {data}=await axios.get('/api/user/data')
            if(data.success)
            {
                setUser(data.user)
                setIsOwner(data.user.role==='Owner')
            }
            else{
                navigate('/')
            }
        }
        catch(err)
        {
            toast.error(err.message)
        }
    }
    // useeffect to retrive form local storage

    useEffect(()=>{
    const storedToken = localStorage.getItem('token')
    if(storedToken){
        setToken(storedToken)
    }
},[])


    // function to fetch all cars form db
    const fetchCars=async()=>{
        try{
            const {data}=await axios.get('api/user/cars')
            if(data.success)
            {
                setCars(data.cars)
            }
            else{
                toast.error(data.message)
            }
        }
        catch(err)
        {
            toast.error(err.message)
        }
    }
    // Function to log out the user
    const logout=()=>{
        localStorage.removeItem('token')
        setToken(null)
        setUser(null)
        setIsOwner(false)
        axios.defaults.headers.common['Authorization']=`Bearer ${token}`
        toast.success('you have been loged out')
    }

    // useffect to fetch user data when token is available
    useEffect(()=>{
    const storedToken = localStorage.getItem('token')
    if(storedToken){
        setToken(storedToken)
        axios.defaults.headers.common['Authorization'] = `Bearer ${storedToken}`
        fetchUser()
        fetchCars()
    }
},[])


    const value={
            navigate,axios,user,setUser,token,setToken,isOwner,setIsOwner,fetchUser,showLogin,setShowLogin,logout,fetchCars,cars,setCars,pickupDate,setPickupDate,returnDate,setReturnDate
    }

    return (<AppContext.Provider value={value}>
            {children}
    </AppContext.Provider>)
}

export const useAppContext=()=>{
    return useContext(AppContext)
}