import type { Movie } from "../types" // import type definitions
import { Link } from "react-router";

interface MovieCardProps {
    movie: Movie;
}

export default function MovieCard({ movie }: MovieCardProps) {

    const reviews = movie.criticReviews.filter(
        (review) => review.isPublished
    );

    const averageRating = reviews.length > 0
        ? reviews.reduce((sum, review) => sum + review.rating, 0) / reviews.length
        : null;
    return (
        <Link to={`/vidsift/${movie.id}`} className="block w-full max-w-xs overflow-hidden rounded-xl border border-zinc-800 bg-zinc-900 transition-transform duration-200 hover:-translate-y-1 hover:border-purple-500">
                <img
                    src={movie.imageUrl}
                    alt={`${movie.title} poster`}
                    className="h-80 w-full object-cover"
                />

                <div className="p-4">
                    <h2 className="text-2xl font-semibold">
                        {movie.title}
                    </h2>

                    <p className="mt-2 font-semibold text-purple-400">
                        {averageRating !== null ? `Average Rating: ${averageRating.toFixed(1)} / 5`
                        : "No ratings yet"}
                    </p>
                </div>
        </Link>
    );
}