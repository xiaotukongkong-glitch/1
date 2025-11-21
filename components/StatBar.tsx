
import React from 'react';
import { PlayerStats } from '../types';
import { BookOpen, Zap, Frown, Smile } from 'lucide-react';

interface StatBarProps {
  stats: PlayerStats;
  day: number;
}

const StatItem: React.FC<{ icon: React.ReactNode; label: string; value: number; color: string }> = ({ icon, label, value, color }) => (
  <div className="flex items-center space-x-2 bg-gray-900/80 p-2 rounded-lg border border-gray-700 min-w-[100px]">
    <div className={`p-1.5 rounded-full ${color} text-white`}>
      {icon}
    </div>
    <div className="flex flex-col">
      <span className="text-[10px] text-gray-400 uppercase tracking-wider">{label}</span>
      <span className="text-sm font-bold text-white">{value}%</span>
    </div>
    <div className="h-1 w-full bg-gray-800 rounded-full mt-1 ml-2 flex-1 overflow-hidden">
      <div 
        className={`h-full ${color} transition-all duration-500 ease-out`} 
        style={{ width: `${Math.min(100, Math.max(0, value))}%` }}
      />
    </div>
  </div>
);

const StatBar: React.FC<StatBarProps> = ({ stats, day }) => {
  return (
    <div className="fixed top-4 left-4 right-4 flex flex-wrap gap-4 justify-between items-start z-20 pointer-events-none">
      {/* Date Display */}
      <div className="glass-panel px-6 py-3 rounded-xl shadow-lg flex items-center">
        <div className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-pink-500 to-violet-500 mr-3">
          Day {day}
        </div>
        <div className="text-xs text-gray-400 font-mono border-l border-gray-600 pl-3">
          青春<br/>模拟器
        </div>
      </div>

      {/* Stats Grid */}
      <div className="flex flex-wrap gap-3 pointer-events-auto">
        <StatItem 
          icon={<BookOpen size={14} />} 
          label="知识" 
          value={stats.knowledge} 
          color="bg-blue-500" 
        />
        <StatItem 
          icon={<Zap size={14} />} 
          label="体力" 
          value={stats.energy} 
          color="bg-yellow-500" 
        />
        <StatItem 
          icon={<Frown size={14} />} 
          label="压力" 
          value={stats.stress} 
          color="bg-red-500" 
        />
        <StatItem 
          icon={<Smile size={14} />} 
          label="心情" 
          value={stats.mood} 
          color="bg-green-500" 
        />
      </div>
    </div>
  );
};

export default StatBar;
