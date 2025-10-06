import { BG_URL } from "../utills/constants";
import GPTMovieSuggestions from "./GPTMovieSuggestions";
import GPTSearchBar from "./GPTSearchBar";

const GPTSearch =() =>{
    return (
        <div>
        <div className="fixed -z-10">
            <img className="w-screen h-screen object-cover object-center" src={BG_URL} />
        </div>
        <div className="pt-[30%] md:p-0">
            <GPTSearchBar />
            <GPTMovieSuggestions />
        </div>
    </div>
    )
};

export default GPTSearch;