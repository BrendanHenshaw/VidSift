import { useState, useEffect } from "react"
import type { Movie } from "../types" // import type definitions
import { Link } from "react-router/internal/react-server-client"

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
            {movies.map((movie) => (
                <div key={movie.id} className="mb-4">
                    <h2 className="text-2xl pb-2">{movie.title}</h2>
                    <p>{movie.synopsis}</p>
                    <p>Genre: {movie.genre.title}</p>
                    <p>Director: {movie.director.name}</p>
                    <p><Link to={`/vidsift/${movie.id}`} className="text-blue-500">View</Link></p>
                </div>
            ))}        
        </>
  )
}
