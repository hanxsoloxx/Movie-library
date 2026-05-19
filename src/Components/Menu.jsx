export default function Menu() {
    return (
        <div className="menu">
        <div className="menu-buttons">
                <button>Browse</button>
                <button>Trending</button>
                <button>New Releases</button>
            </div>
            <select name="" id="">
                <option value="all">All</option>
                <option value="action">Action</option>
                <option value="drama">Drama</option>
                <option value="horror">Horror</option>
                <option value="romance">Romance</option>
                <option value="mystery">Mystery</option>
                <option value="music">Music</option>
            </select>
            <p className="p-text">Showing 7 movies</p>
        </div>
    )
}