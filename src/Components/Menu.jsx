export default function Menu(props) {
    const { count } = props
    return (
        <div className="menu">
        <div className="menu-buttons">
                <button onClick={() => props.category("popular")}>Browse</button>
                <button onClick={() => props.category("trending")}>Trending</button>
                <button onClick={() => props.category("now_playing")}>New Releases</button>
            </div>
            <select name="" id="" onChange={(event) => props.menu(event.target.value)}>
                <option value="all">All</option>
                <option value="28">Action</option>
                <option value="18">Drama</option>
                <option value="27">Horror</option>
                <option value="10749">Romance</option>
                <option value="9648">Mystery</option>
                <option value="10402">Music</option>
            </select>
            <p className="p-text">{count} Movies</p>
        </div>
    )
}