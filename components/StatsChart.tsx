import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts';
import { PokemonStat } from '../types';

interface StatsChartProps {
  stats: PokemonStat[];
  color: string;
}

const formatStatName = (name: string) => {
  const map: Record<string, string> = {
    'hp': 'HP',
    'attack': 'ATK',
    'defense': 'DEF',
    'special-attack': 'SPA',
    'special-defense': 'SPD',
    'speed': 'SPE'
  };
  return map[name] || name;
};

const StatsChart: React.FC<StatsChartProps> = ({ stats, color }) => {
  const data = stats.map((stat) => ({
    name: formatStatName(stat.stat.name),
    value: stat.base_stat,
    fullName: stat.stat.name
  }));

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={data}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 40, bottom: 5 }}
        >
          <XAxis type="number" domain={[0, 255]} hide />
          <YAxis
            dataKey="name"
            type="category"
            tick={{ fill: 'rgba(255,255,255,0.7)', fontSize: 12, fontWeight: 800, fontFamily: 'Share Tech Mono' }}
            width={35}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            cursor={{ fill: 'rgba(255,255,255,0.1)' }}
            contentStyle={{ 
              backgroundColor: 'rgba(0,0,0,0.8)', 
              borderRadius: '8px', 
              border: '1px solid rgba(255,255,255,0.2)',
              color: '#fff',
              boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.5)' 
            }}
            itemStyle={{ color: '#fff' }}
          />
          <Bar dataKey="value" radius={[0, 4, 4, 0]} barSize={16} background={{ fill: 'rgba(255,255,255,0.05)' }}>
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={color} fillOpacity={0.9} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StatsChart;