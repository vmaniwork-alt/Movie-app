import React, { useEffect, useState } from "react";
import Moviecard from "../components/Moviecard";



const Home =()=>{

    const[movies,setMovies]=useState([]);
    const[page ,setPage]=useState(1)
    const [search,setsearch]=useState('')
    useEffect(()=>{
        let url=   `https://api.themoviedb.org/3/movie/popular?page=${page}&api_key=45ca4a791f2d08a34f5adccab400afdd`;

        if(search){
            url=   `https://api.themoviedb.org/3/search/movie?query=${search}&api_key=45ca4a791f2d08a34f5adccab400afdd`
        }


        fetch(url)
        .then((response)=>response.json())
        .then((data)=>setMovies(data.results));
    },[page,search]);

    return(
        <div className="p-4 pt-16">
       <input type="text" placeholder="Search Movies....."
       className="border  bg-gray-900 text-white p-2 w-3/4 md:w-1/2  border-gray-700 rounded bg-opacity-60 
       backdrop-blur-md fixed top-16 left-1/2 transform -translate-x-1/2 z-10"

       onChange={(e)=>setsearch(e.target.value)}
       
       ></input>
       <div className="grid grid-cols- md:grid-cols-3 lg:grid-cols-4 gap-4 mt-16">
       {movies.map(movie =>{
        return(<Moviecard key={movie.id}movie={movie}/> );
       })}
      </div>
       
       <div className="pagination-container flex justify-between mt-5">

        <button
        disabled={page==1}
        onClick={()=>{
            setPage((prev)=>prev -1);
        }}
        className="bg-gray-700 text-white rounded p-1">PREV</button>
        <button 
        
           onClick={()=>{
            setPage((prev)=>prev +1);
        }}
        className="bg-gray-700 text-white rounded p-1">NEXT</button>



       </div>
        </div>
        
    )
};
export default Home;