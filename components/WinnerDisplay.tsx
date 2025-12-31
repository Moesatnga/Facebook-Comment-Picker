
import React from 'react';
import { Comment } from '../types';

interface WinnerDisplayProps {
  winner: Comment;
  onClose: () => void;
}

const WinnerDisplay: React.FC<WinnerDisplayProps> = ({ winner, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <div className="bg-white rounded-3xl shadow-2xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="gradient-bg p-8 text-center text-white relative">
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-white/80 hover:text-white"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <div className="inline-block p-1 rounded-full bg-white/20 mb-4">
            <div className="bg-yellow-400 p-3 rounded-full">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 20 20">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>
          </div>
          <h2 className="text-3xl font-extrabold mb-1">WE HAVE A WINNER!</h2>
          <p className="text-white/80 text-sm uppercase tracking-widest font-semibold">Randomly Selected</p>
        </div>
        
        <div className="p-8 text-center">
          <img 
            src={winner.avatar} 
            alt={winner.author} 
            className="w-24 h-24 rounded-full mx-auto border-4 border-blue-500 shadow-lg -mt-20 relative z-10"
          />
          <h3 className="text-2xl font-bold text-gray-800 mt-4">{winner.author}</h3>
          <div className="mt-6 bg-gray-50 p-6 rounded-2xl italic text-gray-600 border border-gray-100 relative">
            <span className="absolute -top-3 left-6 text-4xl text-blue-200">“</span>
            {winner.text}
            <span className="absolute -bottom-6 right-6 text-4xl text-blue-200">”</span>
          </div>
          
          <div className="mt-8 flex gap-3">
            <button 
              onClick={onClose}
              className="flex-1 px-6 py-3 border-2 border-gray-200 rounded-xl font-bold text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Close
            </button>
            <button 
              onClick={() => window.print()}
              className="flex-1 px-6 py-3 gradient-bg text-white rounded-xl font-bold hover:opacity-90 transition-opacity shadow-lg"
            >
              Share Proof
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WinnerDisplay;
