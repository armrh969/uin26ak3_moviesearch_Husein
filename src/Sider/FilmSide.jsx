import { useState, useEffect } from "react";
import { useParams, useLocation, Link } from "react-router-dom";
import { hentFilmDetaljer } from "../Tjenester/API";

function FilmSide() {
  
  const [detaljer, setDetaljer] = useState(null);
  const location = useLocation();
  // Henter ID fra location state som ble sendt via Link
  const movieID = location.state?.id;

  useEffect(() => {
    if (movieID) {
      // Henter filmdetaljer basert på ID
      hentFilmDetaljer(movieID).then(data => setDetaljer(data));
    }
    console.dir(location)
  }, [movieID]);
// Viser en melding mens dataene hentes
  if (!detaljer) return <p>Laster...</p>;

  return (
    <article>
      <header>
        <Link to="/">← Tilbake</Link>
        <h1>{detaljer.Title}</h1>
      </header>
      <section>
        <img src={detaljer.Poster} alt={detaljer.Title} />
        <p><strong>Beskrivelse:</strong> {detaljer.Plot}</p>
        <p><strong>Sjanger:</strong> {detaljer.Genre}</p>
      </section>
    </article>
  );
}
export default FilmSide;


