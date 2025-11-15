import React, { useEffect, useState } from 'react'
import './MoviesList.css'
import { useHistory } from 'react-router-dom/cjs/react-router-dom.min'
import { useParams } from 'react-router-dom/cjs/react-router-dom.min'
import axios  from 'axios'
import { GettingData } from '../Context/Context'
export default function MovieList(props) {
  const param = useParams()
  const {gettingMovieTrailer} = GettingData()
  const [movies, setMovies] = useState(props.movies)
  const {release_date}=props;
    
  const history = useHistory();
  const user_id = param.id

  const MovieId = async(id) => {
    gettingMovieTrailer(user_id,id,history);
  }
  
 
  
  return (
    <div className='slide'>
      <img onClick={() => MovieId(movies.id)}   src={`https://image.tmdb.org/t/p/original/${movies.poster_path}`} />
      <h1 className='titlex'>{movies.original_name===undefined ? movies.title : movies.original_name}</h1>
      <p className='released-date'>{release_date ? movies.release_date : ''}</p>
    </div>
  )
}
