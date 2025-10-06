// import { useEffect, useState } from "react";
// import { API_OPTIONS } from "../utills/constants";

// const useMovieTrailer = (movieId) =>{
//     const [trailerId, setTrailerId] = useState(null);
//        const getMovieVideos = async () =>{
//             const data = await fetch("https://api.themoviedb.org/3/movie/"+movieId+"/videos?language=en-US",API_OPTIONS)
//             const json = await data.json();
//             console.log(json);
    
//             const filterData = json.results.filter(video => video.type === "Trailer");
//             const trailer =filterData.length ? filterData[0] : json.results[0];
//             console.log(trailer)
//             setTrailerId(trailer.key)
//         };
//         useEffect(()=>{
//             getMovieVideos();
//         },[]);

// }

// export default useMovieTrailer;