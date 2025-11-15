import React,{useState,useEffect} from 'react'
import { useParams } from 'react-router-dom/cjs/react-router-dom.min'
import './Profile.css'
import axios from 'axios'
import clone from './netclone.png'
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min'
export default function Profile() {
    const history=useHistory();
    const param=useParams()
    const id=param.id;
    const [profileData,setProfileData]=useState({
         firstName:"testing",
         secondName:"justTesting",
         email:"testing@gmail.com",
         password:"test@123"
    })

    // async function load (){
    //   try{
    //   const data=await axios.post("http://localhost:2000/homePageData",{id:id},{
    //     headers:{
    //       'Content-Type':'application/json'
    //     }
    //   })
    //   setProfileData(data.data);
    //   }catch(err){
    //     console.log(err)
    //   }
    // }
    // useEffect(()=>{
    //     load()
    // },[])
  return (
    <div className='profileForm'>
      <button className='backbtn' onClick={()=>history.push(`/homePage/${param.id}`)}>Back</button>
          <h1>Profile Data</h1>
        <div className='profileContainer'>
          <div className='profileBox'>

             <div className='profileLabels'>
                <label>First Name</label>
                <label>Second Name</label>
                <label>Your Email</label>
                <label>Your Password</label>
             </div>
             <div className='profileInfo'>
              <label>{profileData ? profileData.firstName : null}</label>
              <label>{profileData ? profileData.secondName: null}</label>
              <label>{profileData ? profileData.email: null}</label>
              <label typeof='password'>*********</label>
             </div>
          </div>
          <div className='up-btn-div'>
           <button className="up-btn">Update Data</button>
          </div>
        </div>
    </div>
  )
}
