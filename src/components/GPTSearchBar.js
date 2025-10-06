import { useDispatch, useSelector } from "react-redux";
import lang from "../utills/languageConstants";
import { useRef } from "react";
import openai from "../utills/openai"
import { API_OPTIONS } from "../utills/constants";
import { addGptMovieResult } from "../utills/gptSlice";

const GPTSearchBar = () =>{
    const dispatch= useDispatch()
    const langKey = useSelector(store =>store.config.lang);

    const searchText = useRef(null);
    const searchMovieTMDB = async(movie) =>{
       const data = await fetch("https://api.themoviedb.org/3/search/movie?query="
        +movie+
        "&include_adult=false&language=en-US&page=1", API_OPTIONS);

       const json = await data.json()
       return json.results;
    }

    const handleGptSearchClick = async() => {
        console.log(searchText.current.value);
        //Make an API call to GPT API and get movie Results

    const gptQuery = 
    "Act as a Movie Recomendation system and suggest some movies for the query :"
     + searchText.current.value +
      ". only give me names of 5 movies, comma seprated like the example result given ahead. Example Result: Gadar, Kingdom, Don, Salaar, Golmal  ";

    const gptResults = await openai.chat.completions.create({
        message:[{role:"user", content: gptQuery}],
        model: "gpt-3.5-turbo",
    });

    if(!gptResults?.choices) {
        return alert("Oops something went wrong");
    }

    console.log(gptResults.choices[0]?.message?.content);

    const gptMovies = gptResults.choices?.[0]?.message?.content.split(",");

    const promiseArray= gptMovies.map((movie) =>searchMovieTMDB(movie));
    //[Each movies give a new promise like promise,promise,promise]

    const tmdbResults = await Promise.all(promiseArray);

    console.log(tmdbResults)
    dispatch(addGptMovieResult({movieNames: gptMovies, movieResults: tmdbResults}));

    };
    return (
    <div className="pt-[10%] flex justify-center">
        <form className="w-full md:w-1/2 bg-black grid grid-cols-12" onSubmit={(e)=>e.preventDefault()}>
            <input type="text"
                ref={searchText}
                className=" p-4 m-4 col-span-9"
                placeholder={lang[langKey].gptSearchPlaceholder} />
            <button
                className="py-2 px-4 m-4 bg-red-700 text-white rounded-lg col-span-3" onClick={handleGptSearchClick}>
                    {lang[langKey].search}
                    </button>

        </form>
    </div>
    )
};

export default GPTSearchBar;