import { Avatar, Button, ImageList, TextField } from '@mui/material';
import React, { useEffect, useState } from 'react'
import SearchIcon from '@mui/icons-material/Search'
import BackIcon from '@mui/icons-material/ArrowBack'
import './HomePage.css'
import clone from './netclone.png'
import axios from 'axios'
import { useParams } from 'react-router-dom/cjs/react-router-dom.min'
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min';
import DataFetching from '../DataFetch/DataFetching';
import { GettingData } from '../Context/Context';
import PlayArrowIcon from '@mui/icons-material/PlayArrow';
import StarsIcon from '@mui/icons-material/Stars';

export default function HomePage() {
  const history = useHistory();
  const { setCategoryChange, isPrimium, allData, setData, setIsLoading, trandingMovies,isLoading,gettingOneImg } = GettingData();
  const [profile, setProfileData] = useState()
  const param = useParams()
  const [search, setSearch] = useState(false);
  const [id, setId] = useState(param.id);
  const [category, setCategory] = useState("movies")
  const [value, setValue] = useState("");
  const searchBarOpen = () => {
    setSearch(true);
  }


  async function load() {
    try {
      const data = await axios.post("http://localhost:2000/homePageData", { id: id }, {
        headers: {
          'Content-Type': 'application/json'
        }
      })
      setProfileData(data.data);
    } catch (err) {
      console.log(err)
    }
  }
  useEffect(() => {
    load()
  }, [])

  const SearchingMoviesChange = (e) => {
    setValue(e.target.value);
  }

  // useEffect(() => {
  //   let filtering = allData.map((item) => {
  //     return item.title.includes(value);
  //   })
  //   setIsLoading(false);
  //   console.log("Filtering", filtering);
  //   setData(filtering);

  // }, [value])

  const changingCategory = (cat) => {
    setCategoryChange(cat)
    setCategory(cat)
  }


  return (
    <div className='homeContainer'>
      <div className='topNavBar'>
        <h1>{profile ? profile.firstname.toUpperCase() : null}</h1>
        {/* <Avatar>N</Avatar> */}
        <Avatar sx={{ bgcolor: 'black', color: 'red' }} size='large' img={clone} style={{ backgroundPosition: 'center' }} onClick={() => history.push(`/homePage/${id}/profile`)} className='avatar'>
          {profile ? profile.firstname[0].toUpperCase() : null}
        </Avatar>
      </div>
      <h1 className='IconHeader'>NetFlix</h1>
      <div className="trandingContainer">
        <h1 style={{color:'white',marginLeft:'130px',fontSize:'25px'}}>Tranding Now <span style={{borderRadius:'3px',fontSize:'10px',color:'gold',border:'1px solid gold',padding:'2px'}}>Only for primium</span></h1>
      <div className="tslider">
      <div className='tslide-track'>
      {
                trandingMovies.length!==0 ? (
          trandingMovies.map((item)=>{
            if(item.title!==undefined || item.original_title!==undefined)  return(
              <div className="tslide">
                 <div style={{position:'relative',marginBottom:'20px'}}>
                  <StarsIcon style={{color:'gold'}}/><span style={{ color: 'gold', border: '1px solid gold', padding: '3px', borderRadius: '5px',marginLeft:'5px' }}>{Math.floor(item.vote_average,3)} IMDB</span>
                 </div>
                 <img className="img" src={`https://image.tmdb.org/t/p/original/${item.poster_path}`}/>
                 <Button style={{color:'black',marginTop:'20px',fontFamily:'Roboto',fontWeight:'400'}} className="wTrand">Play:  <PlayArrowIcon style={{color:'black',marginBottom:'2px'}}/> {item.title===undefined ? item.original_title : item.title}</Button>
              </div>
             )
          })
        ):null
     }
     </div>
     </div>
      </div>
      <div className='homePage'>
        {
          search ? (
            <div>
              <Button type="submit"><BackIcon onClick={() => setSearch(false)} style={{ fontSize: '40px', color: 'red', fontWeight: '100' }} /></Button>
              <input type="search" onChange={(e) => SearchingMoviesChange(e)} placeholder='Search any videos or movies' className='SearchBar' />
              <Button><SearchIcon style={{ fontSize: '40px', color: 'red', fontWeight: '100' }} /></Button>
            </div>
          )
            : (

              <div class='nav_bar'>
                <div class='right_nav_bar'>
                  <Button style={category == 'movies' ? { borderBottom: '2px solid red' } : null} onClick={() => changingCategory("movies")}>Movies</Button>
                  <Button style={category == 'tvShows' ? { borderBottom: '2px solid red' } : null} onClick={() => changingCategory("tvShows")}>Tv Shows</Button>
                  <Button>Search History</Button>
                  {
                    isPrimium ? (
                      null
                    ) : (
                      <div style={{ marginTop: '15px' }}>
                        <Button style={{ color: 'gold', border: '1px solid gold', padding: '3px', borderRadius: '5px' }}>Get Primium </Button>
                        <p style={{ fontWeight: 'bold', color: 'gray', fontSize: '10px', marginTop: '5px', marginLeft: '20px' }}>For Watch the Top rated and Ads Free</p>
                      </div>
                    )
                  }

                </div>
                <div className='left_nav_bar'>
                  <Button ><SearchIcon onClick={() => searchBarOpen()} style={{ fontSize: '30px' }} size="large" /></Button>
                  <Avatar></Avatar>
                </div>
              </div>
            )}
        <div style={{ width: "100%" }}>
          <DataFetching />
        </div>
      </div>
    </div>
  )
}
