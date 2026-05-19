import movies from "./moviesdata"
import Header from "./Components/Header"
import Menu from "./Components/Menu"
import MovieCard from "./Components/moviecard"

export default function App () {
  const movieCards = movies.map((movie) => {
    return <MovieCard
        key={movie.id}
        {...movie}
    />
})

return (
  <>
  <Header />
  <Menu />
  <div className="movies-grid">
  {movieCards}
  </div>
  </>
)
}


