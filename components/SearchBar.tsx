import React, { useState, useCallback } from 'react';
import { Search } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  isLoading: boolean;
}

const SearchBar: React.FC<SearchBarProps> = ({ onSearch, isLoading }) => {
  const [inputValue, setInputValue] = useState('');

  const handleSubmit = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      onSearch(inputValue);
    }
  }, [inputValue, onSearch]);

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-xl mx-auto mb-8 relative z-50">
      <div className="relative group transition-all duration-300 transform hover:scale-[1.02]">
        <div className="absolute inset-y-0 left-0 pl-5 flex items-center pointer-events-none">
          <Search className={`h-5 w-5 text-white/50 group-focus-within:text-white transition-colors duration-300`} />
        </div>
        <input
          type="text"
          className="block w-full pl-12 pr-32 py-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-full leading-5 placeholder-white/40 text-white focus:outline-none focus:ring-2 focus:ring-white/30 focus:border-transparent shadow-lg hover:shadow-xl hover:bg-white/15 transition-all duration-300 font-medium"
          placeholder="Busca un Pokémon..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          disabled={isLoading}
        />
        <button
          type="submit"
          disabled={isLoading || !inputValue.trim()}
          className="absolute inset-y-1.5 right-1.5 px-6 bg-white text-slate-900 rounded-full font-bold hover:bg-cyan-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-white/50 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 text-sm tracking-wide"
        >
          {isLoading ? '...' : 'SCAN'}
        </button>
      </div>
    </form>
  );
};

export default SearchBar;