import React, { useState, useRef, useMemo } from 'react';
import { PROJECTS } from './constants';
import ProjectCard from './components/ProjectCard';

type ViewState = 'INTRO' | 'SWIPE' | 'RESULTS';

const App: React.FC = () => {
  const [view, setView] = useState<ViewState>('INTRO');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userVotes, setUserVotes] = useState<number[]>([]); // Array of Project IDs the user voted YES for
  
  // Drag state
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [dragX, setDragX] = useState(0); // Current drag delta

  const cardRef = useRef<HTMLDivElement>(null);

  // --- LOGIC: Swipe Handlers ---

  const handleDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setStartX(clientX);
  };

  const handleDragMove = (e: React.MouseEvent | React.TouchEvent) => {
    if (!isDragging) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setDragX(clientX - startX);
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    const threshold = 100; // px to trigger swipe

    if (dragX > threshold) {
      handleVote(true); // Right swipe (Like)
    } else if (dragX < -threshold) {
      handleVote(false); // Left swipe (Pass)
    } else {
      setDragX(0); // Reset position if not swiped far enough
    }
  };

  const handleVote = (liked: boolean) => {
    if (liked) {
      const currentProject = PROJECTS[currentIndex];
      setUserVotes(prev => [...prev, currentProject.id]);
    }

    setDragX(liked ? 500 : -500); // Animate off screen

    setTimeout(() => {
      const nextIndex = currentIndex + 1;
      if (nextIndex >= PROJECTS.length) {
        setView('RESULTS');
      } else {
        setCurrentIndex(nextIndex);
        setDragX(0);
      }
    }, 300); // Wait for transition
  };

  // --- LOGIC: Results Calculation ---

  const leaderboard = useMemo(() => {
    // Clone projects and add user votes to the initial mock votes
    const calculated = PROJECTS.map(p => ({
      ...p,
      finalVotes: p.initialVotes + (userVotes.includes(p.id) ? 1 : 0),
      userVoted: userVotes.includes(p.id)
    }));
    // Sort by votes desc
    return calculated.sort((a, b) => b.finalVotes - a.finalVotes);
  }, [userVotes]);

  const topWinner = leaderboard[0];

  // --- RENDER ---

  const renderIntro = () => (
    <div className="flex flex-col items-center text-center space-y-8 animate-fadeIn max-w-sm mx-auto">
        <div className="relative">
             <div className="absolute -inset-4 bg-gradient-to-r from-remaxBlue to-remaxRed opacity-20 blur-xl rounded-full"></div>
             <div className="relative text-6xl">🗳️</div>
        </div>
        
        <div className="space-y-2">
            <h1 className="text-4xl font-black text-slate-900 leading-tight">
                Yılın En İyi<br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-remaxRed to-remaxBlue">
                    AI Projesini Seç
                </span>
            </h1>
            <p className="text-slate-500">
                RE/MAX AI ekibinin 2024 projelerini oyla.<br/>
                Beğendiklerini <b className="text-green-600">sağa</b>, ilgini çekmeyenleri <b className="text-red-500">sola</b> kaydır.
            </p>
        </div>

        <button 
            onClick={() => setView('SWIPE')}
            className="w-full py-4 bg-slate-900 text-white rounded-2xl font-bold text-lg shadow-xl shadow-slate-900/20 active:scale-95 transition-all"
        >
            Oylamaya Başla
        </button>
    </div>
  );

  const renderSwipeDeck = () => {
    // We render the current card and the one behind it
    const currentProject = PROJECTS[currentIndex];
    const nextProject = PROJECTS[currentIndex + 1];

    return (
        <div className="relative w-full max-w-md h-[60vh] md:h-[500px] flex-none">
            {/* Background Card (Next Project) */}
            {nextProject && (
                <div className="absolute inset-0 bg-white rounded-3xl shadow-sm border border-slate-200 transform scale-95 translate-y-4 opacity-50 z-0 pointer-events-none">
                    <ProjectCard project={nextProject} />
                </div>
            )}

            {/* Foreground Card (Current Project) */}
            {currentProject && (
                <div 
                    ref={cardRef}
                    className="absolute inset-0 z-10 touch-none cursor-grab active:cursor-grabbing"
                    style={{ 
                        transform: `translateX(${dragX}px) rotate(${dragX * 0.05}deg)`,
                        transition: isDragging ? 'none' : 'transform 0.3s ease-out'
                    }}
                    onMouseDown={handleDragStart}
                    onMouseMove={handleDragMove}
                    onMouseUp={handleDragEnd}
                    onMouseLeave={() => isDragging && handleDragEnd()}
                    onTouchStart={handleDragStart}
                    onTouchMove={handleDragMove}
                    onTouchEnd={handleDragEnd}
                >
                    <ProjectCard project={currentProject} dragX={dragX} />
                </div>
            )}

            {/* Control Buttons (For accessibility or desktop) */}
            <div className="absolute -bottom-24 left-0 right-0 flex justify-center gap-6">
                <button 
                    onClick={() => handleVote(false)}
                    className="w-16 h-16 bg-white rounded-full shadow-lg border border-slate-100 text-red-500 flex items-center justify-center hover:scale-110 active:scale-90 transition-all"
                >
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
                 <button 
                    onClick={() => handleVote(true)}
                    className="w-16 h-16 bg-gradient-to-tr from-green-400 to-green-600 rounded-full shadow-lg shadow-green-500/30 text-white flex items-center justify-center hover:scale-110 active:scale-90 transition-all"
                >
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"></path></svg>
                </button>
            </div>
        </div>
    );
  };

  const renderResults = () => (
    <div className="w-full h-full flex flex-col animate-fadeIn overflow-hidden">
        <div className="text-center mb-6 flex-none">
            <h2 className="text-2xl font-black text-slate-900">Canlı Sonuçlar</h2>
            <p className="text-sm text-slate-500">RE/MAX Global Ağ Oylaması (Demo)</p>
        </div>

        <div className="flex-1 overflow-y-auto px-1 pb-20 space-y-4">
            {/* Top Winner Highlight */}
            <div className="bg-gradient-to-r from-yellow-100 to-orange-50 p-6 rounded-2xl border border-yellow-200 text-center shadow-sm relative overflow-hidden mb-6">
                 <div className="absolute -top-6 -right-6 text-9xl opacity-10 rotate-12">🏆</div>
                 <div className="relative z-10">
                     <span className="inline-block px-3 py-1 bg-yellow-400 text-yellow-900 text-xs font-bold rounded-full mb-2">2024 KAZANANI</span>
                     <div className="text-4xl mb-2">{topWinner.icon}</div>
                     <h3 className="text-xl font-black text-slate-900 mb-1">{topWinner.title}</h3>
                     <p className="text-yellow-800 font-medium text-sm">{topWinner.finalVotes.toLocaleString()} oy</p>
                 </div>
            </div>

            {/* List */}
            {leaderboard.slice(1).map((p, idx) => (
                <div key={p.id} className="flex items-center gap-4 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                    <div className="text-slate-400 font-bold w-4 text-center">{idx + 2}</div>
                    <div className="text-2xl">{p.icon}</div>
                    <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-center mb-1">
                             <h4 className="font-bold text-slate-900 text-sm truncate">{p.title}</h4>
                             {p.userVoted && <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full font-bold">OYUNUZ</span>}
                        </div>
                        
                        {/* Fake Progress Bar */}
                        <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
                            <div 
                                className="bg-remaxBlue h-full rounded-full" 
                                style={{ width: `${(p.finalVotes / topWinner.finalVotes) * 100}%` }}
                            ></div>
                        </div>
                        <div className="text-right text-[10px] text-slate-400 mt-1 font-medium">{p.finalVotes.toLocaleString()} oy</div>
                    </div>
                </div>
            ))}
        </div>
        
        <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-slate-50 to-transparent">
             <button onClick={() => window.location.reload()} className="w-full py-3 bg-white border border-slate-200 text-slate-600 rounded-xl font-bold shadow-sm active:scale-95 transition-all text-sm">
                Oylamayı Sıfırla
             </button>
        </div>
    </div>
  );

  return (
    <div className="relative h-[100dvh] w-full overflow-hidden bg-slate-50 text-slate-900 font-sans">
        {/* Background Gradients */}
        <div className="absolute top-0 left-0 right-0 h-64 bg-gradient-to-b from-white to-transparent pointer-events-none z-0"></div>

        <div className="relative z-10 h-full w-full flex flex-col">
             {/* Header */}
            <header className="flex-none p-6 flex justify-between items-center z-20">
                <div className="flex items-center gap-2 font-black text-xl tracking-tighter">
                    <span className="bg-remaxRed text-white px-2 py-0.5 rounded shadow-sm">RE/MAX</span>
                    <span className="text-remaxBlue">AI</span>
                </div>
                {view !== 'INTRO' && (
                    <div className="text-xs font-bold text-slate-400 bg-white px-3 py-1 rounded-full shadow-sm border border-slate-100">
                        {view === 'RESULTS' ? 'SONUÇLAR' : `${currentIndex + 1} / ${PROJECTS.length}`}
                    </div>
                )}
            </header>

            {/* Main Content */}
            <main className="flex-1 flex flex-col items-center justify-center px-6 relative w-full max-w-lg mx-auto">
                {view === 'INTRO' && renderIntro()}
                {view === 'SWIPE' && renderSwipeDeck()}
                {view === 'RESULTS' && renderResults()}
            </main>
        </div>
    </div>
  );
};

export default App;
