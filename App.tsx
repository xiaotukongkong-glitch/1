
import React, { useState } from 'react';
import { useGameState } from './hooks/useGameState';
import { SceneType, SCENE_CONFIG } from './types';
import StatBar from './components/StatBar';
import DialogueBox from './components/DialogueBox';
import ActionMenu from './components/ActionMenu';
import NavigationModal from './components/NavigationModal';
import { Menu } from 'lucide-react';

const App: React.FC = () => {
  const { gameState, handleAction, jumpToScene, examData, answerExam } = useGameState();
  const [isNavOpen, setIsNavOpen] = useState(false);

  // Background image (blurred environment)
  const bgUrl = `https://picsum.photos/seed/${SCENE_CONFIG[gameState.currentScene].backgroundSeed}/1920/1080`;
  
  // Dynamic Character Image based on expression
  // Using pollinations.ai for on-the-fly anime generation. 
  // We fix the description to keep the character consistent ("silver hair, blue eyes") and change the expression.
  const characterSeed = 42; // Fixed seed for character consistency
  const charPrompt = `anime girl student, silver hair, blue eyes, school uniform, cute, high quality, masterpiece, ${gameState.characterExpression || 'smiling'} expression`;
  const charUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(charPrompt)}?width=600&height=900&nologo=true&seed=${characterSeed}&model=flux`;

  return (
    <div className="relative w-full h-screen overflow-hidden bg-black font-['Noto_Sans_SC']">
      
      {/* 1. Background Layer (Blurred) */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center transition-all duration-1000 ease-in-out blur-[4px] scale-105 opacity-60"
        style={{ backgroundImage: `url(${bgUrl})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900/30 via-transparent to-slate-900/90" />

      {/* 2. Character Layer (Centered) */}
      {!examData && (
        <div className="absolute bottom-0 left-0 right-0 flex justify-center z-0 pointer-events-none">
           <img 
             key={gameState.characterExpression} // Force re-render for animation when expression changes
             src={charUrl} 
             alt="Character" 
             className="h-[90vh] object-contain drop-shadow-[0_0_30px_rgba(0,0,0,0.5)] animate-in fade-in slide-in-from-bottom-10 duration-700"
           />
        </div>
      )}

      {/* 3. HUD: Stats */}
      <StatBar stats={gameState.stats} day={gameState.day} />

      {/* 4. HUD: Controls */}
      <div className="absolute top-4 right-4 z-30 flex gap-2">
        <button 
            onClick={() => setIsNavOpen(true)}
            className="p-3 rounded-full bg-slate-800/50 hover:bg-pink-600 backdrop-blur-md border border-white/10 text-white transition-all shadow-lg"
            title="场景跳转"
        >
            <Menu size={24} />
        </button>
      </div>

      {/* 5. Main Game Area */}
      <div className="relative z-10 w-full h-full flex flex-col justify-end pb-8">
        
        {/* Action Menu (Dynamic Options) */}
        {gameState.currentScene !== SceneType.EXAM_DAY && (
             <ActionMenu 
             actions={gameState.currentOptions}
             onAction={handleAction}
             disabled={gameState.isProcessing}
           />
        )}

        {/* Exam Special UI */}
        {gameState.currentScene === SceneType.EXAM_DAY && examData && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-900/80 backdrop-blur-md z-20 animate-in zoom-in-95 duration-300">
                <div className="bg-slate-800 p-8 rounded-2xl max-w-2xl w-full border border-pink-500/50 shadow-2xl">
                    <div className="text-pink-400 font-bold mb-2 uppercase tracking-widest text-sm">期末考试</div>
                    <h2 className="text-2xl text-white font-bold mb-8 leading-relaxed">{examData.question}</h2>
                    <div className="grid grid-cols-1 gap-4">
                        {examData.options.map((opt, idx) => (
                            <button 
                                key={idx}
                                onClick={() => answerExam(idx)}
                                className="p-5 text-left bg-slate-700/50 hover:bg-pink-600 border border-slate-600 hover:border-pink-400 rounded-xl text-white transition-all group"
                            >
                                <span className="font-bold mr-4 text-slate-400 group-hover:text-white bg-slate-900 px-2 py-1 rounded">{String.fromCharCode(65 + idx)}</span>
                                {opt}
                            </button>
                        ))}
                    </div>
                </div>
            </div>
        )}

        {/* Dialogue Box */}
        <DialogueBox 
            speaker={gameState.speaker}
            text={gameState.dialogue}
            isProcessing={gameState.isProcessing}
        />
      </div>

      {/* Navigation / Debug Menu */}
      <NavigationModal 
        isOpen={isNavOpen}
        onClose={() => setIsNavOpen(false)}
        onJump={(scene) => {
            jumpToScene(scene);
            setIsNavOpen(false);
        }}
      />

    </div>
  );
};

export default App;
