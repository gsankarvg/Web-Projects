import MovieCard from "../components/MovieCard"
import { useState, useEffect } from "react"
import { getMovies } from "../services/api"
import "../css/Home.css"

function Home(){
const [searchQuery, setSearchQuery] = useState("")
const [movies, setMovies] = useState([])

// Fetch default movies on mount
    useEffect(() => {
        async function fetchDefaultMovies() {
            const results = await getMovies("Avengers") // or any popular keyword
            setMovies(results)
        }
        fetchDefaultMovies()
    }, [])


const handleSeach = async (e) => {
    e.preventDefault()
    if (!searchQuery.trim()) return
    const results = await getMovies(searchQuery)
    setMovies(results)
}

return(
    <div className="home">
        <form onSubmit={handleSeach} className="search-form">
            <input type="text" 
            placeholder="Type..." 
            className="search-input" 
            value={searchQuery} onChange={(e) => (setSearchQuery(e.target.value))} />
            <button type="submit" className="search-button">Search</button>
        </form>
        <div className="movies-grid">
             {movies.length > 0 ? (
                    movies.map((movie) => (
                        <MovieCard movie={movie} key={movie.imdbID} />
                    ))
                ) : (
                    <p>No movies found. Try searching!</p>
                )}
        </div>
    </div>
)

}

export default Home

