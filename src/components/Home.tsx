import { useState, useEffect } from "react"
import type { Movie } from "../types" // import type definitions
import MovieCard from "./MovieCard";
import "../index.css"
//import { Link } from "react-router";

export default function Home() {
  const [movies, setMovies] = useState<Movie[] | null>(null)
  const apiUrl = "https://localhost:7047/api/vidsift"


  useEffect(() => {
    fetch(apiUrl)
      .then((response) => response.json())
      .then((data: Movie[]) => setMovies(data))
  }, [])

  // note: the "div" in the loop below should be its own component and pass the trail data as props

  if (!movies) 
    return <p>Loading...</p>
  else
    return (
        <>        
            <h1 className="text-4xl pb-4">Movies</h1>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(200px,1fr))] gap-6">
            {movies.map((movie) => (
                <MovieCard key={movie.id} movie={movie} />
            ))}     
            </div>
        </>
  )
}
