import React from 'react';
import { getTypeTheme } from '../utils/theme';

interface TypeBadgeProps {
  type: string;
}

const TypeBadge: React.FC<TypeBadgeProps> = ({ type }) => {
  const theme = getTypeTheme(type);

  return (
    <span
      className={`relative overflow-hidden group px-6 py-1.5 rounded-full text-sm font-bold tracking-widest uppercase text-white shadow-lg backdrop-blur-sm border border-white/20 transition-all duration-300 hover:scale-110 cursor-default`}
      style={{
        background: `linear-gradient(135deg, ${theme.color}dd, ${theme.color}88)`,
        textShadow: '0 2px 4px rgba(0,0,0,0.3)'
      }}
    >
      <span className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></span>
      {type}
    </span>
  );
};

export default TypeBadge;