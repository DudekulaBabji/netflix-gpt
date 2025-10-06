import { createSlice } from "@reduxjs/toolkit";

const movieSlice = createSlice({
    name: "movies",
    initialState: {
        nowPlayingMovies: null,
        TrailerVideo: null
    },
    reducers: {
        addNowPlayingMovies : (state, action) =>{
            state.nowPlayingMovies = action.payload;
        },
          addPopularMovies : (state, action) =>{
            state.popularMovies = action.payload;
        },
          addTrendingMovies : (state, action) =>{
            state.trendingMovies = action.payload;
        },
           addUpComingMovies : (state, action) =>{
            state.upComingMovies = action.payload;
        },
           addHorrorMovies : (state, action) =>{
            state.horrorMovies = action.payload;
        },
        addTrailerVideo:(state, action) =>{
            state.TrailerVideo = action.payload;

        }
    }
})

export const {addNowPlayingMovies, addTrailerVideo, addPopularMovies, addTrendingMovies, addUpComingMovies, addHorrorMovies} = movieSlice.actions;
export default movieSlice.reducer;