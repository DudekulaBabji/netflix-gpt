import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../utills/constants";
import { useEffect } from "react";
import { addPopularMovies } from "../utills/moviesSlice";



const usePopularMovies = () =>{
    // fetch data from TMDB API and update store
       const dispatch = useDispatch();

    const getPopularMovies = async () =>{
        const data = await fetch('https://api.themoviedb.org/3/tv/top_rated?page=1', API_OPTIONS)

        const json = await data.json();
        console.log(json.results);
        dispatch(addPopularMovies(json.results));
    };

    useEffect(()=>{
        getPopularMovies();

    },[])
}
export default usePopularMovies;