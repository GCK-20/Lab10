function PokemonCard({ pokemon }) {
  const addFavorite = () => {
    const stored = localStorage.getItem("favorites");
    const favorites = stored ? JSON.parse(stored) : [];

    if (!favorites.find(p => p.name === pokemon.name)) {
      favorites.push({
        name: pokemon.name,
        id: pokemon.id,
        url: `https://pokeapi.co/api/v2/pokemon/${pokemon.id}/`
      });
      localStorage.setItem("favorites", JSON.stringify(favorites));
      alert(`${pokemon.name} agregado a favoritos!`);
    } else {
      alert(`${pokemon.name} ya está en favoritos.`);
    }
  };

  return (
    <div className="pokemon-card">
      <h2>{pokemon.name}</h2>
      <img src={pokemon.sprites.front_default} alt={pokemon.name} />
      <div>
        <p><strong>Altura:</strong> {pokemon.height / 10}m</p>
        <p><strong>Peso:</strong> {pokemon.weight / 10}kg</p>
        <p><strong>Tipo:</strong> {pokemon.types.map(t => t.type.name).join(', ')}</p>
      </div>
      <button onClick={addFavorite}>⭐ Agregar a favoritos</button>
    </div>
  );
}

export default PokemonCard;