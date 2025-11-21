
import React from 'react';
import { SceneType, SCENE_CONFIG } from '../types';
import { Map, X } from 'lucide-react';

interface NavigationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onJump: (scene: SceneType) => void;
}

const NavigationModal: React.FC<NavigationModalProps> = ({ isOpen, onClose, onJump }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden">
        <div className="p-4 border-b border-slate-700 flex justify-between items-center bg-slate-800">
          <div className="flex items-center gap-2 text-pink-500">
            <Map size={20} />
            <h2 className="font-bold text-lg">场景跳转 (Debug)</h2>
          </div>
          <button onClick={onClose} className="text-slate-400 hover:text-white transition-colors">
            <X size={20} />
          </button>
        </div>
        
        <div className="p-4 grid grid-cols-1 gap-2 max-h-[60vh] overflow-y-auto">
          {Object.values(SceneType).map((scene) => (
            <button
              key={scene}
              onClick={() => onJump(scene)}
              className="flex items-center p-3 rounded-lg hover:bg-pink-600/20 hover:border-pink-500 border border-slate-800 transition-all text-left group"
            >
              <div className="bg-slate-800 p-2 rounded group-hover:bg-pink-500 transition-colors">
                <div className="w-2 h-2 rounded-full bg-white/50" />
              </div>
              <div className="ml-3">
                <div className="font-semibold text-slate-200 group-hover:text-white">
                  {SCENE_CONFIG[scene].label}
                </div>
                <div className="text-xs text-slate-500 group-hover:text-pink-300">
                  切换时间线至此事件
                </div>
              </div>
            </button>
          ))}
        </div>
        
        <div className="p-4 bg-slate-950 text-xs text-slate-500 text-center border-t border-slate-800">
          上帝模式：您可以随意改变世界线的走向
        </div>
      </div>
    </div>
  );
};

export default NavigationModal;
