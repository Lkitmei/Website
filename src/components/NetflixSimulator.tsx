import React, { useState, useEffect } from 'react';
import { 
  X, Play, Plus, Check, Info, Search, Bell, RotateCcw, Sparkles, TrendingUp, Film, Tv, Heart, Shuffle, ArrowUp, Compass
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NetflixSimulatorProps {
  version: 'v1' | 'v2';
  onClose: () => void;
}

interface MovieItem {
  id: string;
  title: string;
  category: string;
  imageColor: string;
  emoji: string;
  rating: string;
  matchScore: string;
  progress?: number; // 0 to 100
  synopsis: string;
}

export default function NetflixSimulator({ version, onClose }: NetflixSimulatorProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'tv' | 'movies'>('all');
  const [isLoading, setIsLoading] = useState(false);
  const [selectedMovie, setSelectedMovie] = useState<MovieItem | null>(null);
  
  // State to simulate "My List" changes
  const [myListIds, setMyListIds] = useState<string[]>(['m1', 'm3']);

  // Movie list database
  const movies: MovieItem[] = [
    {
      id: 'm1',
      title: 'FairPrice Group Discount',
      category: 'movies',
      imageColor: 'from-[#D81F26] to-pink-950',
      emoji: '🛒',
      rating: 'Daily',
      matchScore: '99%',
      progress: 45,
      synopsis: 'Save up to 4% rebate on groceries and earn LinkPoints at all FairPrice supermarkets, Unity pharmacies, and Kopitiam food courts.'
    },
    {
      id: 'm2',
      title: 'NTUC Care Fund Voucher',
      category: 'tv',
      imageColor: 'from-orange-600 to-amber-950',
      emoji: '🧧',
      rating: 'Annual',
      matchScore: '94%',
      progress: 85,
      synopsis: 'An annual assistance programme providing eligible members up to $150 worth of digital vouchers for daily grocery and school essentials.'
    },
    {
      id: 'm3',
      title: 'My First Skool Priority',
      category: 'tv',
      imageColor: 'from-[#0F172A] to-[#1E293B]',
      emoji: '🎒',
      rating: 'Family',
      matchScore: '91%',
      progress: 10,
      synopsis: 'Priority registration and child care subsidies for NTUC Union members at over 150 My First Skool centers across Singapore.'
    },
    {
      id: 'm4',
      title: 'Kopitiam 10% Beverage Off',
      category: 'movies',
      imageColor: 'from-purple-900 to-neutral-900',
      emoji: '☕',
      rating: 'Daily',
      matchScore: '95%',
      progress: 60,
      synopsis: 'Enjoy a permanent 10% discount on food and drinks at all participating Kopitiam outlets when you scan and pay using the FairPrice App.'
    },
    {
      id: 'm5',
      title: 'NTUC Health Senior Day Care',
      category: 'tv',
      imageColor: 'from-pink-500 to-red-800',
      emoji: '👵',
      rating: 'Senior',
      matchScore: '96%',
      synopsis: 'Subsidised rates for eldercare services, senior activity centres, rehabilitation therapy, and home care services for members parents.'
    },
    {
      id: 'm6',
      title: 'Wild Wild Wet 1-for-1 Pass',
      category: 'movies',
      imageColor: 'from-teal-800 to-neutral-950',
      emoji: '🌊',
      rating: 'Promo',
      matchScore: '89%',
      synopsis: 'Get 1-for-1 day passes or special package discounts at Downtown Easts premier water park during off-peak and school holidays.'
    }
  ];

  // Simulator reload animation handler
  const triggerReload = (filter: 'all' | 'tv' | 'movies') => {
    setSelectedFilter(filter);
    if (version === 'v2') {
      setIsLoading(true);
      setTimeout(() => {
        setIsLoading(false);
      }, 1000);
    }
  };

  const handleToggleMyList = (id: string) => {
    if (myListIds.includes(id)) {
      setMyListIds(prev => prev.filter(item => item !== id));
    } else {
      setMyListIds(prev => [...prev, id]);
    }
  };

  // V1 Rows vs V2 Rows:
  // V1 list order: 1. Trending, 2. International Dramas, 3. My List (down at the bottom!)
  // V2 list order: 1. My List (promoted to top for fast retrieval!), 2. Continue Watching (progress tracking), 3. Trending Now
  const trendingList = movies.filter(m => selectedFilter === 'all' || m.category === selectedFilter);
  const internationalList = movies.slice().reverse().filter(m => selectedFilter === 'all' || m.category === selectedFilter);
  const myList = movies.filter(m => myListIds.includes(m.id) && (selectedFilter === 'all' || m.category === selectedFilter));
  const continueWatchingList = movies.filter(m => m.progress !== undefined && (selectedFilter === 'all' || m.category === selectedFilter));

  return (
    <div className="fixed inset-0 bg-black/95 backdrop-blur-md z-50 overflow-y-auto p-4 md:p-8 flex items-center justify-center">
      <div className="bg-neutral-950 w-full max-w-5xl rounded-2xl border border-neutral-800 overflow-hidden flex flex-col shadow-2xl relative max-h-[92vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between bg-black px-6 py-4 border-b border-neutral-900 text-white">
          <div className="flex items-center gap-3">
            <span className="text-xl font-black tracking-tighter text-netflix-red">NTUC</span>
            <div className="h-4 w-px bg-white/30" />
            <h4 className="text-sm font-semibold tracking-wide uppercase opacity-90 hidden sm:inline-block">NTUC Online</h4>
            <div className="h-4 w-px bg-white/30 hidden sm:block" />
            
            {version === 'v1' ? (
              <span className="text-xs font-bold tracking-widest bg-neutral-900 text-neutral-300 px-3 py-1 rounded-full uppercase border border-neutral-850">
                V1 — Current Replica
              </span>
            ) : (
              <span className="text-xs font-bold tracking-widest bg-emerald-500/10 text-emerald-400 px-3 py-1 rounded-full uppercase border border-emerald-500/20 flex items-center gap-1 animate-pulse">
                <Check className="h-3 w-3" /> V2 — Revised Version
              </span>
            )}
          </div>
          
          <button 
            onClick={onClose}
            className="p-1 rounded-full bg-neutral-900 hover:bg-neutral-800 text-neutral-300 hover:text-white transition-all cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Simulator Area */}
        <div className="flex-grow overflow-y-auto bg-neutral-950 text-neutral-100 relative pb-10">
          
          {/* Internal Mock Navigation Bar */}
          <div className="bg-black/60 sticky top-0 z-20 px-6 py-3 border-b border-neutral-900 backdrop-blur flex items-center justify-between">
            <div className="flex items-center gap-6">
              <span className="text-xl font-bold text-netflix-red hidden md:inline">NTUC</span>
              <div className="flex gap-4">
                <button 
                  onClick={() => triggerReload('all')}
                  className={`text-xs font-semibold hover:text-white transition-colors cursor-pointer ${selectedFilter === 'all' ? 'text-white border-b-2 border-netflix-red pb-1' : 'text-neutral-400'}`}
                >
                  All Benefits
                </button>
                <button 
                  onClick={() => triggerReload('tv')}
                  className={`text-xs font-semibold hover:text-white transition-colors cursor-pointer ${selectedFilter === 'tv' ? 'text-white border-b-2 border-netflix-red pb-1' : 'text-neutral-400'}`}
                >
                  Union Perks
                </button>
                <button 
                  onClick={() => triggerReload('movies')}
                  className={`text-xs font-semibold hover:text-white transition-colors cursor-pointer ${selectedFilter === 'movies' ? 'text-white border-b-2 border-netflix-red pb-1' : 'text-neutral-400'}`}
                >
                  Discounts & Vouchers
                </button>
              </div>
            </div>

            <div className="flex items-center gap-4 text-neutral-400 text-xs">
              <div className="relative hidden sm:block">
                <Search className="h-4 w-4 absolute left-2 top-1.5" />
                <input 
                  type="text" 
                  placeholder="Search perks, vouchers..." 
                  disabled
                  className="bg-neutral-900 text-xs border-0 rounded-md py-1 px-8 w-45 text-neutral-400 cursor-not-allowed"
                />
              </div>
              <Bell className="h-4 w-4" />
              <div className="h-6 w-6 rounded bg-neutral-800 border border-neutral-700 flex items-center justify-center text-[10px] font-bold text-white">
                UX
              </div>
            </div>
          </div>

          {/* Hero Banner Mockup */}
          <div className="relative h-60 md:h-80 bg-gradient-to-t from-neutral-950 via-neutral-900 to-neutral-850 flex items-end p-6 md:p-8">
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent z-1" />
            <div className="absolute inset-0 bg-radial-[circle_at_bottom] from-transparent via-neutral-950/20 to-neutral-950/90 z-1" />
            
            {/* Ambient Background visual graphic */}
            <div className="absolute inset-0 bg-gradient-to-br from-red-950/40 to-neutral-950/60 flex items-center justify-center text-8xl md:text-9xl opacity-25 select-none font-extrabold text-netflix-red">
              NTUC
            </div>

            <div className="relative z-10 max-w-lg space-y-3">
              <span className="text-[10px] tracking-widest font-bold uppercase text-neutral-400 flex items-center gap-1">
                <Sparkles className="h-3 w-3 text-red-500" /> ACTIVE MEMBER HIGHLIGHT
              </span>
              <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight">FairPrice Discounts</h2>
              <div className="flex items-center gap-3 text-xs font-medium text-neutral-300">
                <span className="text-green-400 font-bold">99% Match</span>
                <span>2026</span>
                <span className="px-1.5 py-0.5 bg-neutral-800 text-[10px] border border-neutral-700 rounded">Daily</span>
                <span>Active</span>
              </div>
              <p className="text-xs md:text-sm text-neutral-300 line-clamp-2 md:line-clamp-3">
                Save up to 4% rebate on groceries and earn LinkPoints at all FairPrice supermarkets, Unity pharmacies, and Kopitiam food courts. Get instant digital voucher payouts.
              </p>
              
              <div className="flex gap-3 pt-2">
                <button 
                  onClick={() => alert("Perk redeemed! Your barcode is active. (Simulated claim feedback)")}
                  className="px-4 py-2 bg-white hover:bg-neutral-200 text-black font-bold rounded flex items-center gap-1.5 text-xs transition-colors cursor-pointer"
                >
                  <Play className="h-4 w-4 fill-current" /> Redeem Now
                </button>
                <button 
                  onClick={() => setSelectedMovie(movies[0])}
                  className="px-4 py-2 bg-neutral-800/80 hover:bg-neutral-700 text-white border border-neutral-700 font-bold rounded flex items-center gap-1.5 text-xs transition-colors cursor-pointer"
                >
                  <Info className="h-4 w-4" /> More Info
                </button>
              </div>
            </div>
          </div>

          {/* Comparative content grids */}
          <div className="p-6 md:p-8 space-y-10">
            {isLoading ? (
              /* High Fidelity Skeleton Loader (V2) */
              <div className="space-y-8 animate-pulse">
                {[1, 2].map((rowIdx) => (
                  <div key={rowIdx} className="space-y-3">
                    <div className="h-4 bg-neutral-800 rounded w-1/4" />
                    <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
                      {[1, 2, 3, 4, 5, 6].map((cardIdx) => (
                        <div key={cardIdx} className="space-y-2">
                          <div className="h-32 bg-neutral-800 rounded-lg" />
                          <div className="h-3 bg-neutral-800 rounded w-3/4" />
                          <div className="h-2 bg-neutral-850 rounded w-1/2" />
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* Loaded Content */
              <div className="space-y-8">
                
                {/* 1. ROW A */}
                {version === 'v2' ? (
                  /* V2: Promoted Saved Perks (First Row!) */
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-2">
                        <ArrowUp className="h-4 w-4 text-netflix-red animate-bounce" /> Saved Perks & Vouchers <span className="text-[10px] font-normal text-neutral-400 capitalize">Reordered to top for efficiency</span>
                      </h4>
                      <span className="text-xs text-neutral-500 font-mono">Feedback Fix: Always-Visible Row</span>
                    </div>

                    {myList.length === 0 ? (
                      <div className="bg-neutral-900/40 border border-neutral-800 rounded-xl p-6 text-center text-neutral-500 text-xs">
                        Your saved perks are empty. Save perks by clicking the "+" button.
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                        {myList.map((movie) => (
                          <MovieCard 
                            key={movie.id} 
                            movie={movie} 
                            version={version}
                            isSaved={myListIds.includes(movie.id)}
                            onToggleSaved={() => handleToggleMyList(movie.id)}
                            onSelect={() => setSelectedMovie(movie)}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  /* V1: Standard Trending Perks Row */
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-white">Trending Perks</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                      {trendingList.map((movie) => (
                        <MovieCard 
                          key={movie.id} 
                          movie={movie} 
                          version={version}
                          isSaved={myListIds.includes(movie.id)}
                          onToggleSaved={() => handleToggleMyList(movie.id)}
                          onSelect={() => setSelectedMovie(movie)}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* 2. ROW B */}
                {version === 'v2' ? (
                  /* V2: Active Redemptions (Claims Tracking) */
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                        <RotateCcw className="h-4 w-4 text-netflix-red" /> Active Redemptions & Claims
                      </h4>
                      <span className="text-xs text-neutral-500 font-mono">Feedback Fix: Constant progress trackers</span>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                      {continueWatchingList.map((movie) => (
                        <MovieCard 
                          key={movie.id} 
                          movie={movie} 
                          version={version}
                          isSaved={myListIds.includes(movie.id)}
                          onToggleSaved={() => handleToggleMyList(movie.id)}
                          onSelect={() => setSelectedMovie(movie)}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  /* V1: Award-winning Union Programs */
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-white">Award-winning Union Programs</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                      {internationalList.map((movie) => (
                        <MovieCard 
                          key={movie.id} 
                          movie={movie} 
                          version={version}
                          isSaved={myListIds.includes(movie.id)}
                          onToggleSaved={() => handleToggleMyList(movie.id)}
                          onSelect={() => setSelectedMovie(movie)}
                        />
                      ))}
                    </div>
                  </div>
                )}

                {/* 3. ROW C */}
                {version === 'v2' ? (
                  /* V2: Rest of Library / Trending */
                  <div className="space-y-3">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-white">Trending Perks</h4>
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                      {trendingList.map((movie) => (
                        <MovieCard 
                          key={movie.id} 
                          movie={movie} 
                          version={version}
                          isSaved={myListIds.includes(movie.id)}
                          onToggleSaved={() => handleToggleMyList(movie.id)}
                          onSelect={() => setSelectedMovie(movie)}
                        />
                      ))}
                    </div>
                  </div>
                ) : (
                  /* V1: Saved Perks (Sunk way down to the bottom) */
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-400">My Saved Perks (Buried Row)</h4>
                      <span className="text-[10px] text-neutral-600">Sunk to bottom</span>
                    </div>
                    {myList.length === 0 ? (
                      <div className="bg-neutral-900/40 border border-neutral-800 rounded-xl p-4 text-center text-neutral-500 text-xs">
                        Your saved list is empty.
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
                        {myList.map((movie) => (
                          <MovieCard 
                            key={movie.id} 
                            movie={movie} 
                            version={version}
                            isSaved={myListIds.includes(movie.id)}
                            onToggleSaved={() => handleToggleMyList(movie.id)}
                            onSelect={() => setSelectedMovie(movie)}
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}

              </div>
            )}
          </div>

          {/* Movie Detail Bottom/Modal Sheet Panel */}
          <AnimatePresence>
            {selectedMovie && (
              <div className="absolute inset-0 bg-black/80 z-30 flex items-end">
                <motion.div 
                  initial={{ y: '100%' }}
                  animate={{ y: 0 }}
                  exit={{ y: '100%' }}
                  transition={{ type: 'spring', damping: 20 }}
                  className="w-full bg-neutral-900 border-t border-neutral-800 p-6 md:p-8 space-y-6 max-h-[80%] overflow-y-auto"
                >
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs bg-red-600 text-white font-bold px-2 py-0.5 rounded uppercase">Exclusive</span>
                        <span className="text-xs text-neutral-400 uppercase tracking-widest">{selectedMovie.category === 'tv' ? 'Union Perk' : 'Voucher Deal'}</span>
                      </div>
                      <h3 className="text-2xl md:text-3xl font-black text-white">{selectedMovie.title}</h3>
                    </div>
                    <button 
                      onClick={() => setSelectedMovie(null)}
                      className="p-1 rounded-full bg-neutral-800 hover:bg-neutral-700 text-neutral-400 hover:text-white cursor-pointer"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="md:col-span-2 space-y-4">
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-green-400 font-bold">{selectedMovie.matchScore} Match</span>
                        <span className="text-neutral-400">2026</span>
                        <span className="px-2 py-0.5 border border-neutral-700 rounded text-xs bg-neutral-950 font-bold">{selectedMovie.rating}</span>
                      </div>
                      
                      <p className="text-sm text-neutral-300 leading-relaxed">
                        {selectedMovie.synopsis}
                      </p>

                      {/* Display Progress if exists */}
                      {selectedMovie.progress !== undefined && (
                        <div className="space-y-1.5 pt-2">
                          <div className="flex justify-between text-xs font-semibold text-neutral-400">
                            <span>Claim Progress ({selectedMovie.progress}%)</span>
                            <span>Fully verified in {Math.round(45 * (selectedMovie.progress / 100))}h</span>
                          </div>
                          <div className="w-full h-1 bg-neutral-800 rounded-full overflow-hidden">
                            <div className="h-full bg-netflix-red" style={{ width: `${selectedMovie.progress}%` }} />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 space-y-4 h-fit">
                      <div className="text-xs font-bold uppercase tracking-wider text-neutral-400">Interactive Controls</div>
                      
                      <div className="space-y-2">
                        <button 
                          onClick={() => alert(`Simulating playback for ${selectedMovie.title}`)}
                          className="w-full bg-netflix-red hover:bg-red-700 text-white font-bold py-2.5 rounded text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Play className="h-3.5 w-3.5 fill-current" /> Watch Episode
                        </button>

                        <button 
                          onClick={() => handleToggleMyList(selectedMovie.id)}
                          className="w-full bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 text-white font-bold py-2.5 rounded text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                        >
                          {myListIds.includes(selectedMovie.id) ? (
                            <>
                              <Check className="h-3.5 w-3.5 text-green-400" /> Saved to My List
                            </>
                          ) : (
                            <>
                              <Plus className="h-3.5 w-3.5" /> Save to My List
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

        </div>

        {/* Footer / Context Info */}
        <div className="bg-black px-6 py-4 border-t border-neutral-900 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <div>
            {version === 'v1' ? (
              <span>🔴 Simulates standard portal: progress buried, list order fixed and suboptimal.</span>
            ) : (
              <span>🟢 Simulates optimized dashboard: promoted rows, constant claim progress, quick details.</span>
            )}
          </div>
          <div className="text-neutral-400 font-medium">
            NTUC Online Usability Case Study
          </div>
        </div>

      </div>
    </div>
  );
}

/* Movie Poster/Card Component */
interface MovieCardProps {
  key?: string;
  movie: MovieItem;
  version: 'v1' | 'v2';
  isSaved: boolean;
  onToggleSaved: () => void;
  onSelect: () => void;
}

function MovieCard({ movie, version, isSaved, onToggleSaved, onSelect }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative rounded-lg overflow-hidden border border-neutral-850 bg-neutral-900 group aspect-[16/10] flex flex-col justify-between transition-all duration-300 hover:border-netflix-red cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onSelect}
    >
      {/* Upper Color Canvas banner */}
      <div className={`flex-grow bg-gradient-to-br ${movie.imageColor} flex items-center justify-center relative`}>
        <span className="text-4xl select-none filter drop-shadow-md">{movie.emoji}</span>
        
        {/* NTUC Badge for original content */}
        <span className="absolute top-1.5 left-1.5 text-netflix-red font-black text-[10px] drop-shadow-lg bg-black/40 px-1 rounded">NTUC</span>

        {/* V2 Info icon triggers directly */}
        {version === 'v2' && (
          <button 
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
            className="absolute top-1.5 right-1.5 p-1 bg-black/60 rounded-full text-neutral-400 hover:text-white hover:scale-105 transition-all cursor-pointer"
          >
            <Info className="h-3 w-3" />
          </button>
        )}

        {/* V2 Always-Visible Progress Bar */}
        {version === 'v2' && movie.progress !== undefined && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-neutral-800">
            <div className="h-full bg-netflix-red" style={{ width: `${movie.progress}%` }} />
          </div>
        )}

        {/* V1 Progress Bar only visible on Hover */}
        {version === 'v1' && movie.progress !== undefined && isHovered && (
          <div className="absolute bottom-0 left-0 right-0 h-1 bg-neutral-800/40">
            <div className="h-full bg-netflix-red animate-pulse" style={{ width: `${movie.progress}%` }} />
          </div>
        )}
      </div>

      {/* Info strip */}
      <div className="p-2.5 bg-neutral-900/90 space-y-1">
        <h5 className="text-[11px] font-bold text-white truncate">{movie.title}</h5>
        <div className="flex justify-between items-center text-[9px] text-neutral-400">
          <span className="text-green-400 font-bold">{movie.matchScore} Match</span>
          <span>{movie.rating}</span>
        </div>
      </div>
    </div>
  );
}
