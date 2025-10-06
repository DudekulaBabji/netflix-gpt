import { useSelector } from "react-redux";
import useNowPlayingMovies from "../hooks/useNowPlayingMovies";
import usePopularMovies from "../hooks/usePopularMovies";
import GPTSearch from "./GPTSearch";
import Header from "./Header";
import MainContainer from "./MainContainer";
import SecondaryConatiner from "./SecondaryConatainer";
import useTrendingMovies from "../hooks/useTrendingMovies";
import useUpComingMovies from "../hooks/useUpcomingMovies";
import useHorrorMovies from "../hooks/useHorrorMovies";


const Browse = () =>{
    const showGptSearch = useSelector(store => store.gpt.showGptSearch);


    useNowPlayingMovies();
    useHorrorMovies();
    useTrendingMovies();
    useUpComingMovies();
    usePopularMovies();
    return (
        <div>
            <Header />
            {showGptSearch ? (
                <GPTSearch />
                ):( 
                <>
                    <MainContainer />
                    <SecondaryConatiner />
                </> 
            )}      
        </div>
    )
};

export default Browse;