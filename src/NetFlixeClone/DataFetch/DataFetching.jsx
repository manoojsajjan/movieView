
import axios from 'axios';
import { useEffect, useState } from 'react';
import MovieList from '../MovieList/MovieList';
import './DataFetching.css'
import {CircularProgress} from '@mui/material';
import { GettingData } from '../Context/Context';
import StarRateIcon from '@mui/icons-material/StarRate';
import ArrowRightAltIcon from '@mui/icons-material/ArrowRightAlt';
import { useHistory, useParams } from 'react-router-dom/cjs/react-router-dom.min';

const DataFetching=()=>{
 const {allData,upcomingMovieData,isLoading,primimus}=GettingData();
 console.log(upcomingMovieData);
 const history=useHistory();
 const params=useParams();
return(
   <div>
    <div className="addExplorCont">
      <div>
        <h1 className='cat-name'>Popular <span style={{borderRadius:'3px',fontSize:'10px',color:'gold',border:'1px solid gold',padding:'2px'}}>Top Rated</span><span style={{color:'gold',marginLeft:'10px',fontSize:'10px',borderRadius:'3px',border:'1px solid gold',padding:'3px',textAlign:'center'}}><StarRateIcon style={{fontSize:'17px'}} />  8.5 - 9.5</span>
      </h1>
      </div>
      <div style={{display:'flex',alignItems:'center',cursor:'pointer',marginBottom:'15px'}}>
      <p style={{color:'gold',fontSize:'15px',fontWeight:'500',fontFamily:'Roboto'}}>Explore Now</p>
      <ArrowRightAltIcon onClick={()=>history.push(`/homePage/${params.id}/Explore`)} style={{color:'red',fontSize:'50px'}}/>
      </div>
    </div>
      <div className='slider'>
        <div className='slide-track'>
          {
            isLoading || allData.length ===0 ? (
               <div className='progress'>
              <CircularProgress color='error' />
            </div>   
            ):(
           allData.map((item,key)=>{
               return (
                <div>
                <MovieList movies={item} key={key}/>
                </div>
              )
             })
            )
          }
        </div>
      </div>

      <hr style={{border:'1px solid red',marginBottom:'30px'}}/>
      {/* upcoming movies */}
      <h1 className='cat-name'>UpComingMovies <span style={{borderRadius:'3px',fontSize:'10px',color:'gold',border:'1px solid gold',padding:'2px'}}>Arriving</span></h1>
      <div className='slider'>
        <div className='slide-track'>
          {
            isLoading || upcomingMovieData.length===0 ? (
              <div className='progress'>
              <CircularProgress value={25} color='error'/>
            </div>     
            ):(
            upcomingMovieData.map((item,key)=>{
              return (
                <div>
                <MovieList release_date={item.release_date} movies={item} key={key}/>
                </div>
              )
             })
            )
          }
        </div>
      </div>


      <hr style={{border:'1px solid red',marginBottom:'30px'}}/>
      <h1 className="cat-name">For Preimimus <span style={{borderRadius:'3px',fontSize:'10px',color:'gold',border:'1px solid gold',padding:'2px'}}>Primimum</span></h1>
      <div className='slider'>
        <div className='slide-track'>
          {
            isLoading || primimus.length===0 ? (
              <div className='progress'>
              <CircularProgress value={25} color='error'/>
            </div>     
            ):(
            primimus.map((item,key)=>{
              return (
                <div>
                <MovieList movies={item} key={key}/>
                </div>
              )
             })
            )
          }
        </div>
      </div>
   </div>
)
}


export default DataFetching