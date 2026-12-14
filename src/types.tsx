export interface Genre {
    id: number
    title: string
}

export interface Rating {
    id: number
    title: string
}

export interface Director {
    id: number
    name: string
}

export interface User {
    name: string
}

export interface Review {
    id: number
    movieID: number
    description: string
    rating: number
    isPublished: boolean
    createdBy: string
    createdDate: string
    user: User
}

export interface Movie {
    id: number
    title: string
    synopsis: string
    genre: Genre
    director: Director
    audienceRating: Rating
    runTime: number
    releaseDate: string
    imageUrl: string
    criticReviews: Review[]
}