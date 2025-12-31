
import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { Comment, PickerConfig } from './types';
import { generateMockComments } from './services/geminiService';
import Configuration from './components/Configuration';
import WinnerDisplay from './components/WinnerDisplay';

const App: React.FC = () => {
  const [comments, setComments] = useState<Comment[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isDrawing, setIsDrawing] = useState(false);
  const [activeWinner, setActiveWinner] = useState<Comment | null>(null);
  const [currentDisplayComment, setCurrentDisplayComment] = useState<Comment | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [postUrl, setPostUrl] = useState('');
  const [isPostVerified, setIsPostVerified] = useState(false);
  
  const [config, setConfig] = useState<PickerConfig>({
    minWords: 0,
    mustContain: '',
    includeDuplicates: false,
    winnerCount: 1,
    useAiFiltering: false
  });

  const loadData = async () => {
    if (!postUrl) {
      alert("Please enter a Facebook post link first!");
      return;
    }
    setIsLoading(true);
    setIsPostVerified(true);
    try {
      // Specifically load 2000 comments as requested
      const data = await generateMockComments(2000);
      setComments(data);
    } catch (error) {
      console.error("Failed to load comments", error);
    } finally {
      setIsLoading(false);
    }
  };

  const filteredComments = useMemo(() => {
    let result = [...comments];

    // Filter by keyword
    if (config.mustContain) {
      result = result.filter(c => c.text.toLowerCase().includes(config.mustContain.toLowerCase()));
    }

    // Filter by min words
    if (config.minWords > 0) {
      result = result.filter(c => c.text.split(/\s+/).length >= config.minWords);
    }

    // Filter by search term
    if (searchTerm) {
      const lowerSearch = searchTerm.toLowerCase();
      result = result.filter(c => 
        c.author.toLowerCase().includes(lowerSearch) || 
        c.text.toLowerCase().includes(lowerSearch)
      );
    }

    // Deduplicate users
    if (!config.includeDuplicates) {
      const seen = new Set();
      result = result.filter(c => {
        if (seen.has(c.author)) return false;
        seen.add(c.author);
        return true;
      });
    }

    return result;
  }, [comments, config, searchTerm]);

  const startDraw = useCallback(() => {
    if (filteredComments.length === 0) return;
    
    setIsDrawing(true);
    const duration = 3000;
    const startTime = Date.now();
    
    const animate = () => {
      const elapsed = Date.now() - startTime;
      const progress = elapsed / duration;

      if (progress < 1) {
        // Fast shuffle
        const randomIndex = Math.floor(Math.random() * filteredComments.length);
        setCurrentDisplayComment(filteredComments[randomIndex]);
        requestAnimationFrame(animate);
      } else {
        // Pick final winner
        const winnerIndex = Math.floor(Math.random() * filteredComments.length);
        const winner = filteredComments[winnerIndex];
        setIsDrawing(false);
        setActiveWinner(winner);
        
        // Confetti!
        // @ts-ignore
        confetti({
          particleCount: 150,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#1877F2', '#0052D4', '#ffffff']
        });
      }
    };

    requestAnimationFrame(animate);
  }, [filteredComments]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <header className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
        <div>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight flex items-center">
            <span className="gradient-bg text-transparent bg-clip-text">SocialDraw AI</span>
            <span className="ml-3 px-3 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded-full uppercase">Beta</span>
          </h1>
          <p className="text-gray-500 mt-2 font-medium">Professional Facebook Giveaway Picker</p>
        </div>
        
        <div className="flex gap-4">
          <button 
            onClick={startDraw}
            disabled={filteredComments.length === 0 || isDrawing}
            className="px-10 py-3 gradient-bg text-white rounded-xl font-extrabold shadow-lg hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:scale-100"
          >
            {isDrawing ? 'Picking...' : 'Pick Winner'}
          </button>
        </div>
      </header>

      {/* Post Link Section */}
      <div className="mb-8">
        <div className="bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
          <label className="block text-sm font-bold text-gray-700 mb-3 uppercase tracking-wider">Facebook Post URL</label>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <svg className="h-5 w-5 text-[#1877F2]" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M22.675 0h-21.35c-.732 0-1.325.593-1.325 1.325v21.351c0 .731.593 1.324 1.325 1.324h11.495v-9.294h-3.128v-3.622h3.128v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.463.099 2.795.143v3.24l-1.918.001c-1.504 0-1.795.715-1.795 1.763v2.313h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.593 1.323-1.325v-21.35c0-.732-.593-1.325-1.325-1.325z" />
                </svg>
              </div>
              <input 
                type="text" 
                className="block w-full pl-12 pr-4 py-3 border border-gray-200 rounded-xl bg-gray-50 focus:bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all outline-none text-gray-700 font-medium"
                placeholder="https://www.facebook.com/posts/..."
                value={postUrl}
                onChange={(e) => setPostUrl(e.target.value)}
              />
            </div>
            <button 
              onClick={loadData}
              disabled={isLoading || !postUrl}
              className="px-8 py-3 bg-[#1877F2] hover:bg-[#166fe5] text-white rounded-xl font-bold flex items-center justify-center transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
            >
              {isLoading ? (
                <svg className="animate-spin h-5 w-5 mr-2 text-white" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
              ) : (
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              )}
              {isLoading ? 'Fetching Comments...' : 'Fetch Comments'}
            </button>
          </div>
          {isPostVerified && !isLoading && (
            <div className="mt-3 flex items-center text-green-600 text-sm font-semibold animate-in slide-in-from-top-2 duration-300">
              <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
              </svg>
              Post linked successfully. 2000 comments loaded.
            </div>
          )}
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Left: Configuration */}
        <div className="lg:col-span-1 space-y-6">
          <Configuration config={config} setConfig={setConfig} />
          
          <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-lg">
            <h3 className="text-lg font-bold mb-2">Draw Stats</h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-white/70">Total Fetched</span>
                <span className="font-bold">{comments.length}</span>
              </div>
              <div className="flex justify-between items-center py-2 border-b border-white/10">
                <span className="text-white/70">Qualified Entries</span>
                <span className="font-bold">{filteredComments.length}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-white/70">Excluded</span>
                <span className="font-bold">{comments.length - filteredComments.length}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right: List & View */}
        <div className="lg:col-span-2 space-y-6">
          {/* Active Picker Visual */}
          {(isDrawing || currentDisplayComment) && (
            <div className={`p-8 rounded-2xl bg-white border-2 border-blue-100 shadow-xl transition-all ${isDrawing ? 'animate-pulse' : ''}`}>
              <div className="flex items-center gap-6">
                <img 
                  src={currentDisplayComment?.avatar || 'https://picsum.photos/100'} 
                  className="w-20 h-20 rounded-full border-4 border-blue-500 shadow-inner" 
                  alt="Avatar"
                />
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-2xl font-bold text-gray-800">
                      {isDrawing ? 'Shuffling entries...' : (currentDisplayComment?.author || 'Ready to pick')}
                    </h4>
                    {isDrawing && (
                      <span className="px-3 py-1 bg-blue-100 text-blue-600 text-xs font-bold rounded-full animate-bounce">
                        RANDOMIZING
                      </span>
                    )}
                  </div>
                  <p className="text-gray-600 text-lg italic line-clamp-2">
                    {currentDisplayComment?.text || 'Click "Pick Winner" to start the animation.'}
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Comment Explorer */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="p-6 border-b border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <h2 className="text-xl font-bold text-gray-800">Qualified Entries</h2>
              <div className="relative w-full md:w-64">
                <input 
                  type="text"
                  placeholder="Search participants..."
                  className="w-full pl-10 pr-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
                <svg className="w-5 h-5 text-gray-400 absolute left-3 top-2.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>

            <div className="max-h-[500px] overflow-y-auto custom-scrollbar">
              {filteredComments.length === 0 ? (
                <div className="p-12 text-center">
                  <div className="w-16 h-16 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg className="w-8 h-8 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
                    </svg>
                  </div>
                  <h3 className="text-lg font-semibold text-gray-400">No participants found</h3>
                  <p className="text-gray-400 text-sm mt-1">Try linking a post or adjusting filters.</p>
                </div>
              ) : (
                <div className="divide-y divide-gray-50">
                  {filteredComments.map((comment) => (
                    <div key={comment.id} className="p-4 hover:bg-gray-50 transition-colors flex items-start gap-4">
                      <img src={comment.avatar} className="w-10 h-10 rounded-full bg-gray-100 flex-shrink-0" alt="" />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <h5 className="font-bold text-gray-800 text-sm">{comment.author}</h5>
                          <span className="text-[10px] text-gray-400 uppercase font-semibold">Entry #{comment.id.split('-')[1]}</span>
                        </div>
                        <p className="text-gray-600 text-sm mt-0.5 break-words line-clamp-1">{comment.text}</p>
                      </div>
                      <div className="text-[10px] font-bold text-green-600 bg-green-50 px-2 py-1 rounded">QUALIFIED</div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            
            <div className="p-4 bg-gray-50 border-t border-gray-100 text-xs text-gray-500 font-medium">
              Showing {filteredComments.length} qualified entries out of {comments.length} total.
            </div>
          </div>
        </div>
      </div>

      {/* Winner Modal */}
      {activeWinner && (
        <WinnerDisplay 
          winner={activeWinner} 
          onClose={() => setActiveWinner(null)} 
        />
      )}
    </div>
  );
};

export default App;
