import { MdStar } from "react-icons/md";
export default function MovieCard (props) {
    const { title, rating, img, year, genre } = props
    return (
    <div className="moviecard">
        <div className="image-wrapper">
            <img src={img.src} alt={img.alt} />
            <p className="rating">
        <MdStar />
        {rating}
    </p>
    </div>
    <p className="title">{title}</p>
    <p className="year">{year} · {genre}</p>

    </div>
    )

}