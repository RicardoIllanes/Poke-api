import React, { useState, useEffect } from 'react';
import { Pokemon, ApiError } from './types';
import { fetchPokemon } from './services/pokeApi';
import { getTypeTheme } from './utils/theme';
import SearchBar from './components/SearchBar';
import PokemonDetails from './components/PokemonDetails';
import { CircleAlert, Loader2, Zap } from 'lucide-react';

const App: React.FC = () => {
  const [pokemon, setPokemon] = useState<Pokemon | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [bgTheme, setBgTheme] = useState('from-slate-900 to-slate-950');

  const handleSearch = async (query: string) => {
    setLoading(true);
    setError(null);
    setPokemon(null);

    try {
      const data = await fetchPokemon(query);
      setPokemon(data);
      // Update background theme based on new pokemon
      if (data.types.length > 0) {
        const type = data.types[0].type.name;
        const theme = getTypeTheme(type);
        setBgTheme(theme.bgGradient);
      }
    } catch (err) {
      const apiError = err as ApiError;
      setError(apiError.message);
      setBgTheme('from-slate-900 to-slate-950');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`min-h-screen relative overflow-hidden transition-colors duration-1000 bg-gradient-to-br ${bgTheme}`}>
      
      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-20 pointer-events-none z-0"></div>

      <div className="relative z-10 flex flex-col items-center min-h-screen py-10 px-4">
        
        {/* Modern Header */}
        <header className="w-full max-w-5xl flex flex-col md:flex-row items-center justify-between mb-12 animate-fade-in-down">
          <div className="flex items-center gap-3 mb-6 md:mb-0">
             <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur border border-white/20">
                <Zap className="text-yellow-400 w-6 h-6 fill-yellow-400" />
             </div>
             <div>
                <h1 className="text-2xl font-bold text-white tracking-widest uppercase font-['Outfit']">
                    PokéDex <span className="text-cyan-400">Holo-X</span>
                </h1>
                <p className="text-xs text-white/40 tracking-[0.2em] uppercase">System Ready v2.0</p>
             </div>
          </div>
          
          <div className="w-full md:w-auto">
             <SearchBar onSearch={handleSearch} isLoading={loading} />
          </div>
        </header>

        {/* Content Area */}
        <main className="w-full max-w-5xl flex-grow flex items-center justify-center transition-all duration-500">
          {loading && (
            <div className="flex flex-col items-center justify-center space-y-4">
              <div className="relative">
                <div className="absolute inset-0 bg-cyan-500/20 blur-xl rounded-full"></div>
                <Loader2 className="h-16 w-16 text-cyan-400 animate-spin relative z-10" />
              </div>
              <p className="text-cyan-200 font-mono animate-pulse tracking-widest">ANALIZANDO DATOS...</p>
            </div>
          )}

          {error && !loading && (
            <div className="glass-panel p-8 rounded-2xl flex items-center space-x-4 max-w-lg border-l-4 border-l-red-500 animate-fade-in">
              <div className="bg-red-500/20 p-3 rounded-full">
                <CircleAlert className="h-8 w-8 text-red-500" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white">Error de Sistema</h3>
                <p className="text-white/60 mt-1">{error}</p>
              </div>
            </div>
          )}

          {pokemon && !loading && (
            <PokemonDetails pokemon={pokemon} />
          )}

          {!pokemon && !loading && !error && (
            <div className="text-center opacity-30 select-none">
                <h2 className="text-8xl md:text-9xl font-black text-white/5 tracking-tighter">
                    READY
                </h2>
            </div>
          )}
        </main>

        {/* Minimal Footer */}
        <footer className="mt-10 text-center">
            <p className="text-xs text-white/20 uppercase tracking-widest font-mono">
                Powered by PokéAPI // Design System Alpha
            </p>
        </footer>

      </div>
    </div>
  );
};

export default App;