import { useState, useEffect } from "react";
import { hentFilmer } from "../Tjenester/API";
import Søk from "../components/Søk";
import FilmListe from "../components/FilmListe";

function Hjem() {
  // State for å lagre listen over filmer
  const [filmer, setFilmer] = useState([]);
  // State for å lagre det brukeren skriver i søkefeltet
  const [sokeord, setSokeord] = useState("");

// Henter James Bond-filmer når komponenten først lastes (Mounting)
  useEffect(() => {
    hentFilmer("James Bond").then(data => setFilmer(data.slice(0, 10)));
  }, []);
// Effekt som kjører når søkeord endres
  useEffect(() => {
    // Krav: Søk trigges kun hvis det er minimum 3 tegn
    if (sokeord.length >= 3) {
      hentFilmer(sokeord).then(data => setFilmer(data.slice(0, 10)));
      // Viser James Bond igjen hvis søkefeltet tømmes
    } else if (sokeord.length === 0) {
      hentFilmer("James Bond").then(data => setFilmer(data.slice(0, 10)));
    }
  }, [sokeord]);

  return (
    <section>
      <header>
        <h1>Søk på Filmer</h1>
        <Søk settSokeord={setSokeord} />
      </header>
      <FilmListe filmer={filmer} />
    </section>
  );
}
export default Hjem;  




