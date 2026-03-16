import { Link } from "react-router-dom";

function FilmCard({ film }) {
 
  const slug = film.Title.replace(/\s+/g, "-").toLowerCase();

  return (
    <article className="film-card">
      <img src={film.Poster !== "N/A" ? film.Poster : "https://via.placeholder.com/300"} alt={film.Title} />
      <h3>{film.Title}</h3>
      <p>{film.Year}</p>
      <Link to={`/${slug}`} state={{ id: film.imdbID }}>Les mer</Link>
    </article>
  );
}
export default FilmCard;
