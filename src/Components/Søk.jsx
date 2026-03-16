function Søk({ settSokeord }) {
  return (
    <nav>
      <input 
        type="text" 
        placeholder="Søk etter filmer..." 
        onChange={(e) => settSokeord(e.target.value)} 
      />
    </nav>
  );
}
export default Søk;
 