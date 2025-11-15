import { paperClasses, styled } from '@mui/material'
import React, { useState } from 'react'
import axios from 'axios'
import './Login.css'
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min'
import {SpeedDial,SpeedDialAction} from '@mui/material'
import { useParams } from 'react-router-dom/cjs/react-router-dom.min'
import { GettingData } from '../Context/Context'

export default function Register() {
    const history=useHistory();
    const param=useParams()
    const id=param.id;
    const {userRegister} = GettingData()
    
    const [message,setMessage]=useState("");
    const [data,setDate]=useState({
      firstname:"",
      secondname:"",
      email:"",
      password:"",
      confirmpassword:""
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
      userRegister(data.firstname, data.secondname, data.email, data.password, data.confirmpassword,history)      
    }
  return (
    <div className="LoginPage">
      <form onSubmit={(e)=>sendingDate(e)}>
        <h1 className='LoginHeader'>Regiseter</h1>
       <div className='LoginField'>
        <div className='labelFields'>
            <label>Enter First Name</label>
            <label>Enter Second Name</label>
            <label>Enter Your Email</label>
            <label>Enter Password</label>
            <label>Confirm Password</label>
        </div>
        <div claasName="inputFields">
        <input  className="activebtn" onChange={(e)=>storingDate(e)} name="firstname" placeholder='firstname'/>
        <input onChange={(e)=>storingDate(e)} name="secondname" type="text" placeholder='secondname'/>
        <input onChange={(e)=>storingDate(e)} name="email" type="text" placeholder='email'/>
        <input onChange={(e)=>storingDate(e)} name="password" type="text" placeholder='password'/>
        <input onChange={(e)=>storingDate(e)} name="confirmpassword" type="text" placeholder='confirmpassword'/>
        </div>
        </div>
        <button className='LoginBtn' type='submit' >Login</button>
        <div class="signinLink">
        <span>Already have an account <button onClick={()=>history.push("/signIn")} style={{color:'red'}}>Click here</button></span>
        </div>
        </form>
       <SpeedDial ariaLabel='Navigation speed dial'  sx={{position:"absolute",buttom:16,right:16}}>
         <SpeedDialAction tooltipTitle={message}/>
        </SpeedDial>
    </div>
  )
}
