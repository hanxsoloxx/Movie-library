import Header from "./Components/Header"
import Menu from "./Components/Menu"
import MovieCard from "./Components/moviecard"
import { useState } from "react"
import { useEffect } from "react"

export default function App () {
  const [activeCategory, setActiveCategory] = useState("popular")
  const [movies, setMovies] = useState([])
  const [selectedGenre, setSelectedGenre] = useState("all")
  const urls = {
    popular: "https://api.themoviedb.org/3/movie/popular?api_key=90d0448689270944e9f41fde18b1f6a8",
    trending: "https://api.themoviedb.org/3/trending/movie/day?api_key=90d0448689270944e9f41fde18b1f6a8",
    now_playing: "https://api.themoviedb.org/3/movie/now_playing?api_key=90d0448689270944e9f41fde18b1f6a8"
}
const [searchTerm, setSearchTerm] = useState("")
const filteredMovies = movies
    .filter(movie => movie.title.toLowerCase().includes(searchTerm.toLowerCase()))
    .filter(movie => selectedGenre === "all" || movie.genre_ids.includes(Number(selectedGenre)))
  useEffect(()=> {
    async function fetchMovies() {
      const response = await fetch(urls[activeCategory])
      const data = await response.json()
      setMovies(data.results)
    }
    fetchMovies()
  }, [activeCategory])
  const movieCards = filteredMovies.map((movie) => {
    return <MovieCard
        key={movie.id}
        {...movie}
    />
})

function handleCategoryChange(category) {
    setActiveCategory(category)
}

return (
  <> 
  <Header onSearch={setSearchTerm} />
  <Menu count={filteredMovies.length} category={handleCategoryChange} menu={setSelectedGenre} />
  <div className="movies-grid">
  {movieCards}
  </div>
  </>
)
}


