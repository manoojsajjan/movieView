import React, { useRef, useEffect, useState } from 'react'
import { Link } from 'react-router-dom/cjs/react-router-dom.min'
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import video from './hero-vid.m4v'
import ArrowDownwardIcon from '@mui/icons-material/ArrowDownward';
import axios from 'axios'
import './Home.css'
import { useParams } from 'react-router-dom/cjs/react-router-dom.min'
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min'

export default function Home() {
  const param=useParams();
  const [id,setId]=useState(param.id);
  const history=useHistory();
  const videoRef = useRef(null);
  const [gamingDecision,setGamingDecision]=useState("");
  const [yourChoice,setYourChoice]=useState("");
  const [computerChoice,setComputerChoice]=useState()
  const choiceing=['rock','paper','sizer']
  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.pause();
      videoRef.current.removeAttribute('src');
      videoRef.current.load();
    }
  })

  function GaminginRules(random_choice){
    setComputerChoice(choiceing[Math.floor(random_choice)]);
    setYourChoice(yourChoice.toLowerCase());
     if (yourChoice===""){
      alert("Please Enter Your Choice First");
     }
     if (computerChoice==='rock' && yourChoice==='paper'){
      return "you Losse the game"
     }
     else if(computerChoice ==='paper' && yourChoice==='rock'){
      return "You Win the game"
     }
     else if(computerChoice === 'sizer' && yourChoice==='paper'){
       return "You Losse the game"
     }
     else if(computerChoice === 'paper' && yourChoice==='sizer'){
       return "You Win the game"
     }
     else if(computerChoice === 'sizer' && yourChoice==='rock'){
      return "Your Win the game"
     }
     else if(computerChoice === 'rock' && yourChoice==='sizer'){
      return "You Losse the game"
     }
     
     else if(computerChoice===yourChoice){
      return "Game is Draw"
     }
  }
  
  const PlayingGame=()=>{
    const random_choice=Math.floor((Math. random() * 3) );
    setGamingDecision(GaminginRules(random_choice));     
  }

  const NewGame=()=>{
    setComputerChoice("");
    setGamingDecision("");
    setYourChoice("");
  }
  
  return (
    
    <div className='home'>
      <div className='log-sin-btn'>
        <button onClick={()=>history.replace("/login")}>Login In</button>
        <button onClick={()=>history.replace("/register")}>Register</button>
      </div>
      <div className='homeContainer2 md:h-full'>
        <div className='textContent'>
          <h1>Unlimited Movies And <br/>TV Shows For You</h1>
          <button onClick={()=>history.push("/signIn")}>Get Started <ArrowRightAltIcon size="large" id='rightIcon' /></button>
        </div>
      </div>
        <div className='downIcongo'>
          <ArrowDownwardIcon className='text-white' id="downIcon"/>
        </div>
      <div className='InfoContainer'>
        <hr className='hr'/>
        <div className='AboutContainer'>
          <h1 className='AboutHead'>About <span>NetFlix</span></h1>
          <div className='AboutInfo'>
            <div className='rightInfo'>
              <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Obcaecati labore, saepe rerum voluptate ex rem dolores quod sunt. Error voluptate ullam ipsam nam nisi modi nulla, pariatur distinctio hic delectus?Lorem ipsum dolor sit amet consectetur, adipisicing elit. Obcaecati labore, saepe rerum voluptate ex rem dolores quod sunt. Error voluptate ullam ipsam nam nisi modi nulla, pariatur distinctio hic delectus?Lorem ipsum dolor sit amet consectetur, adipisicing elit. Obcaecati labore, saepe rerum voluptate ex rem dolores quod sunt. Error voluptate ullam ipsam nam nisi modi nulla, pariatur distinctio hic delectus?</p>
            </div>
            <div className='leftInfo'>
              <video ref={videoRef} width='350' height='850' controls autoPlay>
                <source src={video} type='video/mp4'></source>
                Your browser does not support this video tag
              </video>
            </div>
          </div>
        </div>
      </div>
      <div className='GamingContainer'>
        <hr className='hr'/>
        <h1 className='AboutHead'>Entertinment Of <span>NetFlix</span></h1>
          <h2 className='gameh2'>Let's play Rock,Paper ad Sizer Game</h2>
             <h3 className='text-red-600 '>Gaming Rulses</h3>
        <div className='gamingInfo'>
          <div className='rightinfo'>
             <ol className='text-white'>
              <li>1. Guess 3 in One Like Rock paper or Sizer You can choice one</li>
              <li>2. Next choice is the computer choice</li>
              <li>3. if you Rock and computer is paper You win the game</li>
              <li>4. if you Sizer and computer is paper You win the game</li>
              <li>5. if you Paper and computer is Sizer You win the game</li>
             </ol>
          </div>
          <div className='leftinfo'>
            
              <input value={yourChoice} onChange={(e)=>setYourChoice(e.target.value)} placeholder='Your Choice' className='gamingChoice'/>
              <input readOnly  placeholder='Computer Choice' value={computerChoice} className='gamingChoice'/>
              <div className='d-flex'>
              <button className='strbtn' onClick={()=>PlayingGame()}>Play!</button>
              <button className='strbtn' onClick={()=>NewGame()}>New Game!</button>
              </div>
              <h1 className='WininingChoice'>You Are : <span className='text-red-500'>{gamingDecision} </span></h1>
          </div>
        </div>
      </div>
      
      <div className='footer'>
        <hr className='hr'/>
        <footer>
          <div className='col-1'>
            <h1>NetFlix</h1>
            <p>@NetFlix.com</p>
          </div>
          <div className="col-2">
            <div className='explore'>
              <p>Explore</p>
              <ul>
                <li>Help Center</li>
                <li>Account</li>
                <li>Ways to Watch</li>
                <li>Only on Netflix</li>
              </ul>
            </div>
            <div className='legal'>
              <p>Legal</p>
              <ul>
                <li>Cookie Preferences</li>
                <li>Privacy Policy</li>
                <li>Terms of Use</li>
                <li>Gift Card Terms</li>
              </ul>
            </div>
            <div className='support'>
              <p>Support</p>
              <ul>
                <li>Faq</li>
                <li>Speed Test</li>
                <li>Contact Us</li>
                <li>Jobs</li>
              </ul>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
