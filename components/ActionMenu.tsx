
import React from 'react';
import { ActionOption } from '../types';
import { ArrowRight } from 'lucide-react';

interface ActionMenuProps {
  actions: ActionOption[];
  onAction: (action: ActionOption) => void;
  disabled: boolean;
}

const ActionMenu: React.FC<ActionMenuProps> = ({ actions, onAction, disabled }) => {
  return (
    <div className="absolute right-8 top-1/2 transform -translate-y-1/2 flex flex-col gap-4 z-20 w-80 pointer-events-none">
      {actions.map((action) => (
        <button
          key={action.id}
          onClick={() => onAction(action)}
          disabled={disabled}
          className={`
            pointer-events-auto group relative overflow-hidden rounded-xl p-5 text-left transition-all duration-300 border
            ${disabled 
              ? 'bg-gray-900/60 border-gray-700 cursor-not-allowed opacity-50 grayscale' 
              : 'bg-slate-900/80 border-pink-500/30 hover:bg-slate-800/90 hover:scale-105 hover:border-pink-500 hover:shadow-[0_0_25px_rgba(236,72,153,0.4)]'
            }
            backdrop-blur-md
          `}
        >
          <div className="relative z-10">
            <h3 className="font-bold text-white text-lg flex items-center justify-between mb-1">
              {action.label}
              {!disabled && <ArrowRight className="w-5 h-5 text-pink-500 opacity-0 group-hover:opacity-100 transform -translate-x-4 group-hover:translate-x-0 transition-all" />}
            </h3>
            <p className="text-sm text-gray-300 font-light leading-snug">{action.description}</p>
            
            {/* Cost/Effect Hints */}
            <div className="flex flex-wrap gap-2 mt-3 opacity-80">
              {action.effect?.knowledge && (
                <span className={`text-xs px-1.5 py-0.5 rounded ${action.effect.knowledge > 0 ? 'bg-blue-500/20 text-blue-300' : 'bg-gray-700 text-gray-400'}`}>
                  {action.effect.knowledge > 0 ? '+' : ''}{action.effect.knowledge} 知识
                </span>
              )}
              {action.effect?.stress && (
                <span className={`text-xs px-1.5 py-0.5 rounded ${action.effect.stress < 0 ? 'bg-green-500/20 text-green-300' : 'bg-red-500/20 text-red-300'}`}>
                  {action.effect.stress > 0 ? '+' : ''}{action.effect.stress} 压力
                </span>
              )}
               {action.effect?.energy && (
                <span className={`text-xs px-1.5 py-0.5 rounded ${action.effect.energy > 0 ? 'bg-yellow-500/20 text-yellow-300' : 'bg-orange-500/20 text-orange-300'}`}>
                  {action.effect.energy > 0 ? '+' : ''}{action.effect.energy} 体力
                </span>
              )}
              {action.effect?.mood && (
                <span className={`text-xs px-1.5 py-0.5 rounded ${action.effect.mood > 0 ? 'bg-pink-500/20 text-pink-300' : 'bg-purple-500/20 text-purple-300'}`}>
                  {action.effect.mood > 0 ? '+' : ''}{action.effect.mood} 心情
                </span>
              )}
            </div>
          </div>
        </button>
      ))}
    </div>
  );
};

export default ActionMenu;
