export interface TypeTheme {
  name: string;
  color: string;
  bgGradient: string;
  accent: string;
  shadow: string;
}

export const getTypeTheme = (type: string): TypeTheme => {
  const themes: Record<string, TypeTheme> = {
    normal: { name: 'normal', color: '#A8A77A', bgGradient: 'from-stone-400 to-stone-600', accent: 'text-stone-200', shadow: 'shadow-stone-500/50' },
    fire: { name: 'fire', color: '#EE8130', bgGradient: 'from-orange-500 to-red-600', accent: 'text-orange-200', shadow: 'shadow-orange-500/50' },
    water: { name: 'water', color: '#6390F0', bgGradient: 'from-blue-400 to-cyan-600', accent: 'text-blue-200', shadow: 'shadow-blue-500/50' },
    electric: { name: 'electric', color: '#F7D02C', bgGradient: 'from-yellow-300 to-yellow-500', accent: 'text-yellow-100', shadow: 'shadow-yellow-400/50' },
    grass: { name: 'grass', color: '#7AC74C', bgGradient: 'from-green-400 to-emerald-600', accent: 'text-green-200', shadow: 'shadow-green-500/50' },
    ice: { name: 'ice', color: '#96D9D6', bgGradient: 'from-cyan-200 to-blue-400', accent: 'text-cyan-100', shadow: 'shadow-cyan-400/50' },
    fighting: { name: 'fighting', color: '#C22E28', bgGradient: 'from-red-600 to-red-800', accent: 'text-red-200', shadow: 'shadow-red-600/50' },
    poison: { name: 'poison', color: '#A33EA1', bgGradient: 'from-fuchsia-500 to-purple-700', accent: 'text-purple-200', shadow: 'shadow-purple-500/50' },
    ground: { name: 'ground', color: '#E2BF65', bgGradient: 'from-amber-400 to-orange-600', accent: 'text-amber-200', shadow: 'shadow-amber-500/50' },
    flying: { name: 'flying', color: '#A98FF3', bgGradient: 'from-indigo-300 to-indigo-500', accent: 'text-indigo-200', shadow: 'shadow-indigo-400/50' },
    psychic: { name: 'psychic', color: '#F95587', bgGradient: 'from-pink-400 to-rose-600', accent: 'text-pink-200', shadow: 'shadow-pink-500/50' },
    bug: { name: 'bug', color: '#A6B91A', bgGradient: 'from-lime-400 to-green-600', accent: 'text-lime-200', shadow: 'shadow-lime-500/50' },
    rock: { name: 'rock', color: '#B6A136', bgGradient: 'from-stone-500 to-stone-700', accent: 'text-stone-300', shadow: 'shadow-stone-600/50' },
    ghost: { name: 'ghost', color: '#735797', bgGradient: 'from-violet-600 to-purple-900', accent: 'text-violet-300', shadow: 'shadow-violet-600/50' },
    dragon: { name: 'dragon', color: '#6F35FC', bgGradient: 'from-indigo-500 to-violet-700', accent: 'text-indigo-300', shadow: 'shadow-indigo-600/50' },
    steel: { name: 'steel', color: '#B7B7CE', bgGradient: 'from-slate-400 to-slate-600', accent: 'text-slate-200', shadow: 'shadow-slate-500/50' },
    fairy: { name: 'fairy', color: '#D685AD', bgGradient: 'from-pink-300 to-rose-400', accent: 'text-pink-100', shadow: 'shadow-pink-400/50' },
  };

  return themes[type] || themes.normal;
};