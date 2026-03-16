import FilmCard from "./FilmCard";
// Komponenten tar imot 'filmer' som en prop fra Hjem-siden (Props Drilling)
function FilmListe({ filmer }) {
  return (
    <section className="film-liste">
      {filmer.map((film) => (
        <FilmCard key={film.imdbID} film={film} />
      ))}
    </section>
  );
}
export default FilmListe;




