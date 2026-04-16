import { useEffect, useState } from "react"
import MovieItem from "./MovieItem.jsx";
import './style.css'
export default function App2(){
  const [movies, setMovies]= useState([]);
  const [input, setInput]= useState("");
  const [search, setSearch]= useState("");
  useEffect(()=>{
    setMovies(JSON.parse(localStorage.getItem("movies")) || [])
  }, [])
  // useEffect(()=>{
  //   setMovies(JSON.parse(localStorage.getItem("movies")))
  //   if (movies == null){
  //     movies = []
  //   }
  // }, [])
  useEffect(()=>{
    localStorage.setItem("movies", JSON.stringify(movies))
  }, [movies])
  // Derived State
  const filteredMovies = movies.filter((movie)=>movie.title.toLowerCase().includes(search.toLowerCase().trim()))
  function handleAddMovie(){
    if(input.trim()=="")return;
    let movie ={
      id: crypto.randomUUID(),
      title: input.trim(),
      watchedStatus: false
    }
    setMovies([...movies, movie]) 
    setInput("");
  }
  return (
    <div id="container">
      <h1>🎬 Movie Watchlist</h1>
        <input
          type="text"
          placeholder="Search movie..."
          onChange={(e)=> setSearch(e.target.value)}
          value={search}
          style={{"display": "block", "width":"40vw", "height": "3vh"}}
      />
        <div style={{"display": "flex", "columnGap": "1vw"}}>
          <input
          type="text"
          placeholder="Add movie..."
          onChange={(e)=> setInput(e.target.value)}
          value={input}
          style={{"width": "28vw", "height": "3vh"}}
      />
      <button 
      style={{"width": "10vw", "height": "4vh", "cursor": "pointer"}}
      onClick={handleAddMovie}>Add</button>
        </div>
        
      <ul>
        {filteredMovies.map((movie)=> (
            <MovieItem
              movie={movie}
              key={movie.id}

            />
        ))}
      </ul>
      {/* <button onClick={()=>setInput("")}>Reset</button> */}
      
    </div>
  )
  
}