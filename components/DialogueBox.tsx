
import React, { useEffect, useState } from 'react';

interface DialogueBoxProps {
  speaker: string;
  text: string;
  isProcessing: boolean;
}

const DialogueBox: React.FC<DialogueBoxProps> = ({ speaker, text, isProcessing }) => {
  const [displayedText, setDisplayedText] = useState('');
  
  // Typewriter effect
  useEffect(() => {
    if (isProcessing) {
      setDisplayedText('');
      return;
    }

    let index = 0;
    setDisplayedText('');
    const timer = setInterval(() => {
      if (index < text.length) {
        setDisplayedText((prev) => prev + text.charAt(index));
        index++;
      } else {
        clearInterval(timer);
      }
    }, 30); // Slightly slower for better reading flow

    return () => clearInterval(timer);
  }, [text, isProcessing]);

  return (
    <div className="absolute bottom-6 left-4 right-4 z-10 flex flex-col items-center pointer-events-none">
      <div className="w-full max-w-4xl pointer-events-auto">
        {/* Speaker Name Tag */}
        {speaker && (
          <div className="bg-gradient-to-r from-pink-500 to-rose-500 text-white px-8 py-1 rounded-t-xl inline-block transform translate-y-1 ml-8 text-base font-bold shadow-lg border-t border-l border-r border-white/20">
            {speaker}
          </div>
        )}
        
        {/* Main Text Box */}
        <div className="glass-panel min-h-[160px] p-6 rounded-2xl rounded-tl-none shadow-[0_10px_40px_rgba(0,0,0,0.5)] border border-white/20 relative overflow-hidden group bg-slate-900/90 backdrop-blur-xl">
          
          {/* Decorative elements */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-pink-500 via-purple-500 to-indigo-500 opacity-70" />
          
          {/* Text Area */}
          <p className="text-xl leading-loose text-white font-medium tracking-wider drop-shadow-sm font-[sans-serif]">
            {isProcessing ? (
              <span className="flex items-center gap-2 text-pink-300 animate-pulse">
                少女思考中...
              </span>
            ) : (
              displayedText
            )}
            {!isProcessing && (
               <span className="inline-block w-2 h-5 ml-1 bg-pink-500 animate-pulse align-middle" />
            )}
          </p>
        </div>
      </div>
    </div>
  );
};

export default DialogueBox;
