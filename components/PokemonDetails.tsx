import React, { useState, useRef, useEffect } from 'react';
import { Pokemon } from '../types';
import TypeBadge from './TypeBadge';
import StatsChart from './StatsChart';
import { getTypeTheme } from '../utils/theme';
import { Ruler, Weight, Sparkles, Volume2, Star } from 'lucide-react';

interface PokemonDetailsProps {
  pokemon: Pokemon;
}

const PokemonDetails: React.FC<PokemonDetailsProps> = ({ pokemon }) => {
  const [isShiny, setIsShiny] = useState(false);
  const [activeTab, setActiveTab] = useState<'stats' | 'info'>('stats');
  const audioRef = useRef<HTMLAudioElement | null>(null);
  
  // Reset shiny state when pokemon changes
  useEffect(() => {
    setIsShiny(false);
  }, [pokemon.id]);

  const mainType = pokemon.types[0].type.name;
  const theme = getTypeTheme(mainType);

  const playCry = () => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5;
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => console.error("Audio play failed", e));
    }
  };

  const getSprite = () => {
    const sprites = pokemon.sprites;
    // Prefer official artwork, fallback to home, then default
    if (isShiny) {
        return sprites.other['official-artwork'].front_shiny || 
               sprites.other.home.front_shiny || 
               sprites.front_shiny;
    }
    return sprites.other['official-artwork'].front_default || 
           sprites.other.home.front_default || 
           sprites.front_default;
  };

  return (
    <div className="relative w-full perspective-1000">
      {/* Audio Element */}
      <audio ref={audioRef} src={pokemon.cries.latest} />

      <div className="glass-panel rounded-3xl overflow-hidden relative transition-all duration-500 hover:shadow-[0_0_50px_rgba(255,255,255,0.15)]">
        
        {/* Dynamic Background Glow */}
        <div 
            className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-30 blur-3xl -z-10 transition-colors duration-700"
            style={{ backgroundColor: theme.color, transform: 'translate(30%, -30%)' }}
        ></div>
        <div 
            className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-20 blur-3xl -z-10 transition-colors duration-700"
            style={{ backgroundColor: theme.color, transform: 'translate(-30%, 30%)' }}
        ></div>

        <div className="flex flex-col md:flex-row min-h-[500px]">
          
          {/* Left Column: Visuals */}
          <div className="w-full md:w-1/2 p-8 flex flex-col items-center justify-center relative">
            <div className="absolute top-6 left-6 font-mono text-white/40 text-sm tracking-widest">
              ID / #{pokemon.id.toString().padStart(4, '0')}
            </div>

            <div className="relative z-10 w-full flex justify-center items-center h-80 group">
                {/* Halo Effect */}
                <div 
                    className="absolute w-64 h-64 rounded-full opacity-0 group-hover:opacity-40 transition-opacity duration-500 blur-xl"
                    style={{ background: `radial-gradient(circle, ${theme.color} 0%, transparent 70%)` }}
                ></div>
                
                <img
                    src={getSprite()}
                    alt={pokemon.name}
                    className="w-64 h-64 md:w-80 md:h-80 object-contain drop-shadow-2xl animate-float transition-all duration-500"
                    style={{ filter: isShiny ? 'brightness(1.1) saturate(1.2)' : 'none' }}
                />
            </div>

            <div className="flex gap-4 mt-6 z-20">
                <button 
                    onClick={playCry}
                    className="p-3 rounded-full bg-white/10 hover:bg-white/20 border border-white/10 backdrop-blur-md transition-all duration-300 hover:scale-110 group"
                    title="Reproducir Grito"
                >
                    <Volume2 className="text-white w-6 h-6 group-hover:text-cyan-300 transition-colors" />
                </button>
                
                <button 
                    onClick={() => setIsShiny(!isShiny)}
                    className={`p-3 rounded-full border backdrop-blur-md transition-all duration-300 hover:scale-110 group ${isShiny ? 'bg-yellow-500/20 border-yellow-500/50' : 'bg-white/10 border-white/10 hover:bg-white/20'}`}
                    title="Alternar Shiny"
                >
                    <Star className={`w-6 h-6 transition-colors ${isShiny ? 'text-yellow-400 fill-yellow-400' : 'text-white'}`} />
                </button>
            </div>
          </div>

          {/* Right Column: Data */}
          <div className="w-full md:w-1/2 bg-black/20 backdrop-blur-sm p-8 flex flex-col border-l border-white/5">
            
            <div className="mb-8">
                <h1 className="text-5xl font-black text-white capitalize mb-4 tracking-tighter holographic-text">
                    {pokemon.name}
                </h1>
                <div className="flex flex-wrap gap-2">
                    {pokemon.types.map((t) => (
                        <TypeBadge key={t.type.name} type={t.type.name} />
                    ))}
                </div>
            </div>

            {/* Custom Tabs */}
            <div className="flex space-x-6 border-b border-white/10 mb-6">
                <button 
                    onClick={() => setActiveTab('stats')}
                    className={`pb-2 text-sm font-bold tracking-widest uppercase transition-colors ${activeTab === 'stats' ? 'text-white border-b-2 border-white' : 'text-white/40 hover:text-white'}`}
                >
                    Estadísticas
                </button>
                <button 
                    onClick={() => setActiveTab('info')}
                    className={`pb-2 text-sm font-bold tracking-widest uppercase transition-colors ${activeTab === 'info' ? 'text-white border-b-2 border-white' : 'text-white/40 hover:text-white'}`}
                >
                    Bio-Datos
                </button>
            </div>

            <div className="flex-grow">
                {activeTab === 'stats' ? (
                    <div className="animate-fade-in">
                        <StatsChart stats={pokemon.stats} color={theme.color} />
                    </div>
                ) : (
                    <div className="animate-fade-in space-y-6">
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                                <div className="flex items-center gap-2 text-white/50 mb-1">
                                    <Ruler size={16} />
                                    <span className="text-xs font-bold uppercase">Altura</span>
                                </div>
                                <span className="text-xl font-mono text-white">{pokemon.height / 10} m</span>
                            </div>
                            <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                                <div className="flex items-center gap-2 text-white/50 mb-1">
                                    <Weight size={16} />
                                    <span className="text-xs font-bold uppercase">Peso</span>
                                </div>
                                <span className="text-xl font-mono text-white">{pokemon.weight / 10} kg</span>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-sm font-bold text-white/50 uppercase mb-3 flex items-center gap-2">
                                <Sparkles size={14} /> Habilidades
                            </h3>
                            <div className="space-y-2">
                                {pokemon.abilities.map((a) => (
                                    <div 
                                        key={a.ability.name} 
                                        className="flex justify-between items-center p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors"
                                    >
                                        <span className="capitalize font-medium text-white">{a.ability.name.replace('-', ' ')}</span>
                                        {a.is_hidden && (
                                            <span className="text-[10px] bg-white/20 px-2 py-1 rounded text-white/80">OCULTA</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default PokemonDetails;