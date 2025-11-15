import { paperClasses, styled } from '@mui/material'
import React, { useState } from 'react'
import axios from 'axios'
import '../Register/Login.css'
import {SpeedDial,SpeedDialAction} from '@mui/material'
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min'
import { GettingData } from '../Context/Context'


export default function Login() {
    const history = useHistory();
    const [message,setMessage]=useState("");
    const {userLogin}=GettingData();
    const [data,setDate]=useState({
      email:"",
      password:""      
    })

    const storingDate=(e)=>{
     console.log(e)
      setDate({
        ...data,
        [e.target.name]:e.target.value
      })
      
    }
    const sendingDate=async(e)=>{
      e.preventDefault();
      userLogin(data.email,data.password,history)
    }
  return (
    <div className="SignInPage">
      <form onSubmit={(e)=>sendingDate(e)}>
        <h1 className='LoginHeader'>Login In</h1>
        <p style={{color:'white'}}>[Please Enter email: testing@gmail.com and password:Test@123]</p>
       <div className='LoginField'>
        <div className='labelFields'>
            <label>Enter Your Email</label>
            <label>Enter Password</label>
            
        </div>
        <div claasName="inputFields">
        <input onChange={(e)=>storingDate(e)} name="email" type="text" placeholder='email'/>
        <input onChange={(e)=>storingDate(e)} name="password" type="text" placeholder='password'/>
        </div>
        </div>
        <button className='LoginBtn' type='submit' >Sign In</button>
        <div className='signinLink'>
        <span>If You Don't have an account Click here <button onClick={()=>history.push("/login")} style={{color:'red'}}>Create Now</button></span>
        </div>
        </form>

       <SpeedDial ariaLabel='Navigation speed dial'  sx={{position:"absolute",buttom:16,right:16}}>
         <SpeedDialAction tooltipTitle={message}/>
        </SpeedDial>
    </div>
  )
}
