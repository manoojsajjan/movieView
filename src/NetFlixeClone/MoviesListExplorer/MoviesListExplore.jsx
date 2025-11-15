import React, { useEffect ,useState} from 'react'
import { GettingData } from '../Context/Context'
import './MoviesListExplore.css'
import StarRateIcon from '@mui/icons-material/StarRate';
import { Button } from '@mui/material';
import ReplyIcon from '@mui/icons-material/Reply';
import {CircularProgress} from '@mui/material';
import { useHistory, useParams } from 'react-router-dom/cjs/react-router-dom.min';

export const MoviesListExplore = () => {
  const { page, setPage, exploreList,setExploreList,IsLoading } = GettingData();
  const [value,setValue]=useState("")
  const [filteredArray,setFillteredArray]=useState(exploreList.length!==0 ? exploreList : [])
  const history=useHistory();
  const params=useParams();

  useEffect(() => {
    const handleScroll = () => {
      if (window.innerHeight + document.documentElement.scrollHeight) {
        setPage((prev) => prev + 1);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [])

  const SearchingValueChange=(e)=>{
     setValue(e.target.value);
  }

  useEffect(()=>{
     const filterValue=exploreList.filter((item)=>{
      return item.title.includes(value);
     })
     setExploreList(filterValue);
  },[value])

  return (
    <div className='moviesListExploreCont'>
      <div style={{display:'flex',flexDirection:'row',justifyContent:'center'}}>
        <Button onClick={()=>history.push(`/homePage/${params.id}`)}><ReplyIcon style={{color:'red',fontSize:'50px'}}/></Button>
        <input value={value} onChange={(e)=>SearchingValueChange(e)} className="exInput" style={{border:'1px solid red',backgroundColor:'transparent',width:'60%',padding:'4px',borderRadius:'4px',color:'white'}} placeholder='Search' type="search" />
      </div>
      <div className="exploreLists">
        {
          exploreList.length !== 0 && !IsLoading ? (
            exploreList.map((item, index) => {
              return (
                <div key={index} className="exploreItem">
                  <p style={{display: 'flex', alignItems: 'center', marginBottom: '-40px', top: '-25px', color: 'gold', position: 'relative', fontWeight: 'bold', fontSize: '15px', fontFamily: 'Roboto' }}><StarRateIcon style={{ marginBottom: '4px' }} /> {item.vote_average}</p>
                  <img src={`https://image.tmdb.org/t/p/original/${item.poster_path}`} />
                  <h1 style={{color:'white',fontSize:'15px',textAlign:'center',marginTop:'8px',fontWeight:'700',marginBottom:'20px'}}>{item.title}</h1>
                </div>
              )
            })
          ) : <div className='progress'>
                  <CircularProgress color='error' />
               </div> 
        }
      </div>
    </div>
  )
}
