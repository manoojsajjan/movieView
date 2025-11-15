import React, { useState, createContext, useContext, useEffect } from 'react'
import axios from 'axios'
import { useParams } from 'react-router-dom'

const ShowingCategory = {
    inital: 'movies',
    tvShows: 'tvShows',
}
const UserContext = createContext();

export const MyContext = ({ children }) => {
    const [category, setCategoryChange] = useState(ShowingCategory.inital);
    const [allData, setData] = useState([])
    const [upcomingMovieData, setUpcomingData] = useState([])
    const [video, setVideoDetails] = useState(null)
    const [movieInfo, setMovieInfo] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [primimus, setPrimimus] = useState([]);
    const [isPrimium, setIsPrimium] = useState(false);
    const [trandingMovies, setTrandingMovies] = useState([]);
    const [exploreList,setExploreList]=useState([]);
    // const param=useParams();

    const options = {
        method: 'GET',
        url: 'https://api.themoviedb.org/3/movie/popular',
        params: { language: 'en-US', page: '1' },
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwOTZjNWU4OGU5NjAzMjkwNmMzM2ZjYWZhYzhmZGE5NCIsIm5iZiI6MTc0NDEzMTYwMy45LCJzdWIiOiI2N2Y1NTYxMzMxYzlmMjcyOTlhZDZkZDQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.9UPtYoYzt-Fd4mhJysyrgUzQiyMrOurhBJGy8L7Wuy8'
        }
    };


    const UpcomingMoviesApi = {
        method: 'GET',
        url: 'https://api.themoviedb.org/3/movie/upcoming',
        params: { language: 'en-US', page: '1' },
        headers: {
            accept: 'application/json',
            Authorization: 'Bearer eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIwOTZjNWU4OGU5NjAzMjkwNmMzM2ZjYWZhYzhmZGE5NCIsIm5iZiI6MTc0NDEzMTYwMy45LCJzdWIiOiI2N2Y1NTYxMzMxYzlmMjcyOTlhZDZkZDQiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.9UPtYoYzt-Fd4mhJysyrgUzQiyMrOurhBJGy8L7Wuy8'
        }
    };

    const gettingData = async () => {
        try {
            const res = await axios.request(options)
            setData(res.data.results)
            setIsLoading(false)
        }
        catch (err) {
            setIsLoading(false)
            console.log(err)
        }
    }

    const gettingUpcomingMovies = async () => {
        try {
            const res = await axios.request(UpcomingMoviesApi)
            setUpcomingData(res.data.results)
            setIsLoading(false)
        }
        catch (err) {
            console.log(err)
            setIsLoading(false)
        }
    }

    const gettingMovieTrailer = async (user_id, id, history) => {
        try {
            const res = await axios.get(`https://api.themoviedb.org/3/movie/${id}/videos?api_key=096c5e88e96032906c33fcafac8fda94&language=end-US`, {
                method: "GET",
                params: { language: 'en-US' },
                headers: { accept: 'application/json', Authorization: 'Bearer manoj' }
            })
            const resMovieInfo = await axios.get("https://api.themoviedb.org/3/movie/755898?api_key=096c5e88e96032906c33fcafac8fda94&language&language=en-US", {
                method: "GEt",
                params: { language: 'en-US' },
                headers: { accept: 'application/json', Authorization: 'Bearer manoj' }
            })

            setVideoDetails(res.data.results[0])
            setMovieInfo(resMovieInfo.data)
            history.replace(`/homePage/${user_id}/${id}`)
            setIsLoading(false)
        } catch (err) {
            console.log(err);
            setIsLoading(false)
        }
    }

    const gettingTvShows = async () => {
        setIsLoading(true);
        try {
            const resp = await axios.get("https://api.themoviedb.org/3/tv/popular?api_key=096c5e88e96032906c33fcafac8fda94&language=en-US&page=1")
            setData(resp.data.results)
            // console.log("tv shows",allData);
        } catch (err) {
            console.log(err);
        }
    }

    const gettingUpcomingTvShows = async () => {
        setIsLoading(true)
        try {
            const resp = await axios.get("https://api.themoviedb.org/3/tv/airing_today?api_key=096c5e88e96032906c33fcafac8fda94&language=en-US&page=1")
            setUpcomingData(resp.data.results);
            setIsLoading(false)
        } catch (err) {
            console.log(err);
            setIsLoading(false)
        }
    }

    const gettingPrimeusMovies = async () => {
        setIsLoading(true)
        try {
            const resp = await axios.get("https://api.themoviedb.org/3/tv/top_rated?api_key=096c5e88e96032906c33fcafac8fda94&language=en-US&page=1")
            setPrimimus(resp.data.results);
            setIsLoading(false)
        } catch (err) {
            console.log(err);
            setIsLoading(false)
        }
    }

    const gettingPrimemusTvShows = async () => {
        setIsLoading(true);
        try {
            const resp = await axios.get("https://api.themoviedb.org/3/tv/top_rated?api_key=096c5e88e96032906c33fcafac8fda94&language=en-US&page=1")
            setPrimimus(resp.data.results);
            setIsLoading(false);
        } catch (err) {
            console.log(err);
            setIsLoading(false);
        }
    }

    const gettingTrandingMovies = async () => {
        setIsLoading(true)
        try {
            const resp = await axios.get("https://api.themoviedb.org/3/trending/all/day?api_key=096c5e88e96032906c33fcafac8fda94&language=en-US");
            setTrandingMovies(resp.data.results);
            setIsLoading(false);
        } catch (err) {
            console.log(err);
            setIsLoading(false);
        }
    }

    const [page,setPage]=useState(1);

    const gettingExplorer=async()=>{
        setIsLoading(true)
        try{
       const resp=await axios.get(`https://api.themoviedb.org/3/discover/movie?api_key=096c5e88e96032906c33fcafac8fda94&include_adult=false&include_video=false&language=en-US&page=${page}&sort_by=popularity.desc`);
       console.log("Explorer",resp,page);
       setExploreList((prev)=>[...prev,...resp.data.results]);
       setIsLoading(false);
        }catch(err){
            setIsLoading(false);
            console.log(err);
        }
    }

   useEffect(()=>{
    gettingExplorer();
   },[page])

    useEffect(() => {
        switch (category) {
            case ShowingCategory.inital:
                // gettingExplorer();
                gettingData();
                gettingUpcomingMovies();
                gettingPrimeusMovies();
                gettingTrandingMovies();
                break
            case ShowingCategory.tvShows:
                gettingTvShows();
                gettingUpcomingTvShows();
                gettingPrimemusTvShows();
                gettingTrandingMovies();
        }
    }, [category])

    const userRegister = async (firstname, secondname, email, password, confirmpassword, history) => {
        try {
            const data = await axios.post("http://localhost:2000/login", { firstname: firstname, secondname: secondname, email: email, password: password, confirmpassword: confirmpassword }, {
                headers: { 'Content-Type': 'application/json' }
            })
            alert("Login is Successfull");
            history.replace(`/login`);
        } catch (err) {
            alert("It is Backend Error")
            alert(err);
        }
    }

    const userLogin = async (email, password, history) => {
        try {
            if(email==="testing@gmail.com") {
            const id = 232390;
            alert("Sign In Successfully");
            history.replace(`/homePage/${id}`);
            }
            else{
                alert("Please Enter Valid information(Below given)")
            }
            // const data = await axios.post("http://localhost:2000/signIn", { email: email, password: password }, {
            //     headers: { 'Content-Type': 'application/json' }
            // })
        } catch (err) {
            alert(err.response.data);
        }
    }

    return (
        <UserContext.Provider value={{
            trandingMovies,setPage,page,exploreList,setExploreList,
            setData, isPrimium, primimus, isLoading, gettingTvShows, setCategoryChange,
            movieInfo, video, setIsLoading, gettingMovieTrailer, userLogin, userRegister, allData, upcomingMovieData
        }}>
            {children}
        </UserContext.Provider>
    )
}

export const GettingData = () => useContext(UserContext);