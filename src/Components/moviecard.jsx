import { MdStar } from "react-icons/md";
export default function MovieCard (props) {
    const { title, vote_average, poster_path, release_date } = props
    return (
    <div className="moviecard">
        <div className="image-wrapper">
            <img src={`https://image.tmdb.org/t/p/w500${poster_path}`} alt={title} />
            <p className="rating">
        <MdStar />
        {vote_average.toFixed(1)}
    </p>
    </div>
    <p className="title">{title}</p>
    <p className="year">{release_date.slice(0, 4)}</p>

    </div>
    )

}