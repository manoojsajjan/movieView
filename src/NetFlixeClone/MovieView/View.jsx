import React, { useEffect, useState } from 'react'
import './View.css'
import YouTube from 'react-youtube';
import { useHistory, useParams } from 'react-router-dom/cjs/react-router-dom.min'
import axios from 'axios';
import { CircularProgress } from '@mui/material';
import { GettingData } from '../Context/Context';
import StarBorderPurple500Icon from '@mui/icons-material/StarBorderPurple500';

export default function View() {
    const { video, movieInfo, isLoading } = GettingData();
    const history=useHistory();
    const params=useParams();
    return (
<div className='watchContainerx'>
<button className="backBtn" onClick={()=>history.replace(`/homePage/${params.id}`)}>Back</button>
<div className='watchPage'>
{
isLoading || video===null  ? (
<CircularProgress />
)
: (
    <div>
        <YouTube className="video" videoId={video.key} />
        <div className='MovieInfo'>
            <button className='watch'>SubScribe To Watch</button>
            <h1 className='movieName text-white'>
                {video.name}
            </h1>
        </div>
        <div className="MovieTitleInfo">
            <div className="mFlex">
                <h1 className="Movieheader">{movieInfo.title}</h1>
                <div className="flex flex-row gap-5 items-center">
                    <p style={{border:'1px solid gold',padding:'5px',borderRadius:'7px',fontSize:'11px'}} className="ans" >Realsed On:  <span style={{color:'gold',fontSize:'10px'}}>{movieInfo.release_date}</span></p>
                    <p style={{border:'1px solid gold',padding:'5px',borderRadius:'7px',fontSize:'11px'}} className='ans'>Languages In:  <span style={{color:'gold',fontSize:'13px'}}>{movieInfo.original_language}</span></p>
                    <p style={{border:'1px solid gold',padding:'5px',borderRadius:'7px',fontSize:'11px'}} className='ans d-flex flex-row items-center justify-center text-center'>Rating:  <span style={{color:'gold',fontSize:'13px'}} >{movieInfo.vote_average}</span> <StarBorderPurple500Icon style={{ color: 'gold',fontSize:'20px' }} /></p>
                </div>
                <h3 style={{color:'gray',fontWeight:'bold',marginTop:'13px'}}>Produced By</h3>
                <div className="producedBy">
                    {
                        movieInfo.production_companies.map((item) => {
                            return (
                                <div>
                                    {/* <img src={item.logo_path}/> */}
                                    <h5>Name: {item.name} </h5>
                                    <p>country: {item.origin_country}</p>
                                </div>
                            )
                        })
                    }
                </div>
                <h2 style={{color:'gray',fontWeight:'bold',marginTop:'13px'}} className="mt-2 mb-2 text-gray-300 font-500">Overview</h2>
                <p style={{fontSize:'12px',color:'#ffffff'}}>{movieInfo.overview}</p>
            </div>
        </div>
    </div>
)
}
</div>
</div>
    )
}
