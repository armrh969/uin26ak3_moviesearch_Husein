const API_KEY = "3487f90c";
// Funksjon for å hente en liste over filmer basert på søkeord
export const hentFilmer = async (sokeord) => {
  // Bruker fetch for å sende forespørsel til OMDb API
  const response = await fetch(`https://www.omdbapi.com/?s=${sokeord}&type=movie&apikey=${API_KEY}`);
  const data = await response.json();
  // Returnerer 'Search' arrayen, eller en tom array hvis ingen treff
  return data.Search || [];
};
// Funksjon for å hente detaljert informasjon om en spesifikk film via ID
export const hentFilmDetaljer = async (id) => {
  const response = await fetch(`https://www.omdbapi.com/?i=${id}&apikey=${API_KEY}`);
  return await response.json();
};



