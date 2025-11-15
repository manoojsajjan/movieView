
import axios from 'axios';
import { useEffect, useState } from 'react';
import MovieList from '../MovieList/MovieList';
import './DataFetching.css'
import {CircularProgress} from '@mui/material';
import { GettingData } from '../Context/Context';

export const TvShowsList = () => {
    const {gettingTvShows,isLoading} = GettingData();

  return (
    <div>
       <h1 className='cat-name'>Popular</h1>
             <div className='slider'>
               <div className='slide-track'>
                 {
                   isLoading || gettingTvShows.length ===0 ? (
                      <div className='progress'>
                     <CircularProgress color='error' />
                   </div>   
                   ):(
                  gettingTvShows.map((item,key)=>{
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
