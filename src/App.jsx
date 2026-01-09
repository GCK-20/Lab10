import { useState, useEffect } from 'react';
import { fetchPokemons } from './services/pokeApi';
import PokemonList from './components/PokemonList';
import SearchBar from './components/SearchBar';
import './styles/styles.css';

function App() {
  const [pokemons, setPokemons] = useState([]);
  const [filteredPokemons, setFilteredPokemons] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [error, setError] = useState(null);
  const [page, setPage] = useState(0);
  const [isLoadingMore, setIsLoadingMore] = useState(false);

  // Cargar la primera página
  useEffect(() => {
    const init = async () => {
      try {
        setLoading(true);
        const data = await fetchPokemons(20, 0);

        // Simular un retraso de 3 segundos
        await new Promise(resolve => setTimeout(resolve, 3000));

        setPokemons(data);
        setFilteredPokemons(data);
        setPage(1); // próxima página será 1
      } catch (err) {
        setError("Error al cargar Pokémon. Intenta nuevamente.");
      } finally {
        setLoading(false);
      }
    };
    init();
  }, []);

  // Filtrado por búsqueda
  useEffect(() => {
    const filtered = pokemons.filter(pokemon =>
      pokemon.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredPokemons(filtered);
  }, [searchTerm, pokemons]);

  // Función para cargar más Pokémon
  const handleLoadMore = async () => {
    setIsLoadingMore(true);
    try {
      const data = await fetchPokemons(20, page * 20);
      setPokemons(prev => [...prev, ...data]);
      setFilteredPokemons(prev => [...prev, ...data]);
      setPage(prev => prev + 1);
    } catch (err) {
      setError("No se pudo cargar más Pokémon.");
    } finally {
      setIsLoadingMore(false);
    }
  };

  if (loading) return (
    <div className="loader">
      <div className="spinner"></div>
      <p>Cargando Pokémon...</p>
    </div>
  );

  if (error) return <div className="error">{error}</div>;

  return (
    <div className="app">
      <h1>Pokédex</h1>
      <SearchBar onSearch={setSearchTerm} />
      <PokemonList pokemons={filteredPokemons} />
      <button onClick={handleLoadMore} disabled={isLoadingMore} style={{ marginTop: 16 }}>
        {isLoadingMore ? "Cargando..." : "Cargar más"}
      </button>
    </div>
  );
}

export default App;