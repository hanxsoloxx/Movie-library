import { MdLocalMovies } from "react-icons/md";
import { IoIosSearch } from "react-icons/io";

export default function Header (props) {
    return (
            <header>
            <div className="header-wrapper">
            <MdLocalMovies />
            Muse TV
            </div>
            <div className="search-wrapper">
            <IoIosSearch onClick={() => document.querySelector('.input').focus()} style={{cursor: 'pointer'}} />
            <input onChange={(event) => props.onSearch(event.target.value)}
            type="text" name="text" className="input" placeholder="Search movies by title" />
            </div>
            </header>
)
}