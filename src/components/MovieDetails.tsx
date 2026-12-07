import { useParams } from "react-router"

export default function MovieDetails() {
  
  // Get the trail id from the URL using React Router
  const id = useParams().id
  // const apiUrl = `https://localhost:7047/api/vidsift/${id}`

  return (
    <div>
      <h1 className="text-4xl pb-4">Movie Details</h1>
      <p>Movie ID: {id}</p>
      <p>Movie  details here...</p>
    </div>
  )
}