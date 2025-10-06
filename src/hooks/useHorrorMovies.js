import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../utills/constants";
import { useEffect } from "react";
import { addHorrorMovies } from "../utills/moviesSlice";



const useHorrorMovies = () =>{
    // fetch data from TMDB API and update store
       const dispatch = useDispatch();

    const getHorrorMovies = async () =>{
        const data = await fetch('https://api.themoviedb.org/3/tv/popular?language=en-US&page=1', API_OPTIONS)

        const json = await data.json();
        console.log(json.results);
        dispatch(addHorrorMovies(json.results));
    };

    useEffect(()=>{
        getHorrorMovies();

    },[])
}
export default useHorrorMovies;