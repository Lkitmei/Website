import React, { useState, useEffect } from 'react';
import { 
  X, Search, ShoppingCart, Check, Truck, Star, ArrowRight, Clock, Tag, Zap, ChevronRight, SlidersHorizontal, Package, Heart, RefreshCw
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AmazonSimulatorProps {
  version: 'v1' | 'v2';
  onClose: () => void;
}

interface ProductItem {
  id: string;
  title: string;
  category: string;
  price: string;
  originalPrice?: string;
  rating: number;
  reviews: number;
  delivery: string;
  prime: boolean;
  emoji: string;
  imageColor: string;
  specs: string;
}

export default function AmazonSimulator({ version, onClose }: AmazonSimulatorProps) {
  const [selectedFilter, setSelectedFilter] = useState<'all' | 'prime' | 'deals' | 'electronics'>('all');
  const [cartCount, setCartCount] = useState(0);
  const [selectedProduct, setSelectedProduct] = useState<ProductItem | null>(null);
  const [checkoutTriggered, setCheckoutTriggered] = useState(false);

  const products: ProductItem[] = [
    {
      id: 'p1',
      title: 'FWD Comprehensive Travel Insurance',
      category: 'electronics',
      price: '$28.00',
      originalPrice: '$35.00',
      rating: 4.8,
      reviews: 148,
      delivery: 'Instant Email Cover Note',
      prime: true,
      emoji: '✈️',
      imageColor: 'from-sky-700 to-sky-950',
      specs: 'Covers medical expenses, flight delay payouts, luggage loss, and 24/7 emergency assistance. Includes COVID-19 coverage.'
    },
    {
      id: 'p2',
      title: 'FWD Flexible Car Insurance',
      category: 'home',
      price: '$62.50/m',
      rating: 4.6,
      reviews: 842,
      delivery: 'Instant PDF Policy in Inbox',
      prime: false,
      emoji: '🚗',
      imageColor: 'from-orange-700 to-amber-950',
      specs: 'Flexible excess options, workshop choice, roadside assistance, lifetime warranty on repairs, and up to 50% NCD protection.'
    },
    {
      id: 'p3',
      title: 'FWD Term Life Insurance Plan',
      category: 'electronics',
      price: '$18.20/m',
      originalPrice: '$22.00/m',
      rating: 4.9,
      reviews: 93,
      delivery: 'No Medical Exam Required',
      prime: true,
      emoji: '🏥',
      imageColor: 'from-teal-700 to-neutral-900',
      specs: 'Get covered up to S$1.5 million for death and terminal illness. High payouts with an easy, 100% online registration flow.'
    },
    {
      id: 'p4',
      title: 'FWD Home Fire & Contents Cover',
      category: 'home',
      price: '$4.50/m',
      originalPrice: '$6.00/m',
      rating: 4.5,
      reviews: 215,
      delivery: 'Instant Cover Confirmation',
      prime: true,
      emoji: '🏠',
      imageColor: 'from-amber-800 to-neutral-950',
      specs: 'Comprehensive coverage for home renovations, household contents, burst pipes, and alternative accommodation assistance.'
    }
  ];

  // Filters calculation
  const filteredProducts = products.filter(p => {
    if (selectedFilter === 'all') return true;
    if (selectedFilter === 'prime') return p.prime;
    if (selectedFilter === 'deals') return p.originalPrice !== undefined;
    if (selectedFilter === 'electronics') return p.category === 'electronics';
    return true;
  });

  const handleAddToCart = (e: React.MouseEvent, title: string) => {
    e.stopPropagation();
    setCartCount(prev => prev + 1);
    alert(`"${title}" saved to your active quotes!`);
  };

  const handleBuyNow = (e: React.MouseEvent, product: ProductItem) => {
    e.stopPropagation();
    setSelectedProduct(product);
    setCheckoutTriggered(true);
  };

  const handleModalCheckout = () => {
    alert("Policy Issued Successfully! Simulated credit card payment authorized on FWD Insurance gateway.");
    setCheckoutTriggered(false);
    setSelectedProduct(null);
    setCartCount(0);
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 overflow-y-auto p-4 md:p-8 flex items-center justify-center">
      <div className="bg-neutral-900 w-full max-w-5xl rounded-2xl border border-neutral-800 overflow-hidden flex flex-col shadow-2xl relative max-h-[92vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between bg-[#232F3E] px-6 py-4 border-b border-neutral-800 text-white">
          <div className="flex items-center gap-3">
            <span className="text-2xl font-black text-amazon-orange">FWD</span>
            <span className="text-[10px] bg-neutral-800 text-neutral-300 font-bold px-1.5 py-0.5 rounded border border-neutral-700 font-mono">INSURANCE</span>
            <div className="h-4 w-px bg-white/30" />
            <h4 className="text-sm font-semibold tracking-wide uppercase opacity-90 hidden sm:inline-block">Usability Sandbox</h4>
            <div className="h-4 w-px bg-white/30 hidden sm:block" />
            
            {version === 'v1' ? (
              <span className="text-xs font-bold tracking-widest bg-neutral-800 text-neutral-300 px-3 py-1 rounded-full uppercase border border-neutral-700">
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
            className="p-1 rounded-full bg-black/30 hover:bg-black/50 text-neutral-300 hover:text-white transition-all cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Simulator Area */}
        <div className={`flex-grow overflow-y-auto relative pb-10 text-neutral-200 ${version === 'v2' ? 'bg-neutral-950' : 'bg-neutral-900'}`}>
          
          {/* Internal Mock Navigation Bar */}
          <div className="bg-[#131921] sticky top-0 z-20 px-6 py-3 border-b border-neutral-800 flex flex-col md:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-4 justify-between w-full md:w-auto">
              <span className="text-lg font-bold text-white flex items-center gap-1.5">
                fwd<span className="text-amazon-orange text-xs font-semibold">.com.sg</span>
              </span>
              
              <div className="flex items-center gap-1.5 text-xs text-neutral-400 font-medium md:hidden">
                <Package className="h-4 w-4 text-amazon-orange" /> Licensed Direct Insurer
              </div>
            </div>

            {/* Mock Search input */}
            <div className="w-full md:max-w-md flex">
              <input 
                type="text" 
                placeholder="Search insurance coverage details..." 
                disabled
                className="w-full bg-neutral-800 text-xs border border-neutral-700 border-r-0 rounded-l-md px-4 py-2 text-neutral-400 cursor-not-allowed"
              />
              <button className="bg-amazon-orange text-neutral-950 px-4 rounded-r-md flex items-center justify-center cursor-not-allowed">
                <Search className="h-4 w-4 font-bold" />
              </button>
            </div>

            <div className="flex items-center gap-6 text-xs font-semibold">
              <div className="hidden md:flex items-center gap-1.5 text-neutral-300">
                <Truck className="h-4 w-4 text-amazon-orange" /> Direct Insurer SG
              </div>
              <div className="relative cursor-pointer flex items-center gap-1 text-neutral-300">
                <ShoppingCart className="h-5 w-5 text-white" />
                <span className="text-xs font-semibold hidden lg:inline">Saved Quotes</span>
                <span className="bg-amazon-orange text-neutral-950 rounded-full font-bold h-4 w-4 flex items-center justify-center text-[9px]">
                  {cartCount}
                </span>
              </div>
            </div>
          </div>

          {/* V1 Cluttered Flash Banner */}
          {version === 'v1' && (
            <div className="bg-[#f08804] text-neutral-950 text-center py-2 px-4 text-xs font-bold uppercase tracking-widest flex items-center justify-center gap-2 animate-pulse">
              <Tag className="h-4 w-4" /> FLASH SALE: GET 25% OFF TRAVEL COVER WITH PROMO CODE TRAVEL25! LIMITED TIME ONLY! <Tag className="h-4 w-4" />
            </div>
          )}

          {/* Main Workspace content */}
          <div className="p-6 md:p-8 space-y-6">
            
            {/* Header / Filter system */}
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 border-b border-neutral-800 pb-4">
              <div>
                <h3 className="text-lg font-bold text-white">Recommended Insurance Policies</h3>
                <p className="text-neutral-400 text-xs mt-0.5">Direct-to-consumer coverage with instant online approval</p>
              </div>

              {/* V2 Unified Pill Filters */}
              {version === 'v2' ? (
                <div className="flex flex-wrap gap-2">
                  <button 
                    onClick={() => setSelectedFilter('all')}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer ${selectedFilter === 'all' ? 'bg-amazon-orange text-neutral-950' : 'bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300'}`}
                  >
                    All Policies
                  </button>
                  <button 
                    onClick={() => setSelectedFilter('prime')}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 ${selectedFilter === 'prime' ? 'bg-amazon-orange text-neutral-950' : 'bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300'}`}
                  >
                    <Check className="h-3 w-3 text-sky-400 font-bold" /> Direct Buy
                  </button>
                  <button 
                    onClick={() => setSelectedFilter('deals')}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 ${selectedFilter === 'deals' ? 'bg-amazon-orange text-neutral-950' : 'bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300'}`}
                  >
                    <Tag className="h-3 w-3" /> Promo Campaigns
                  </button>
                  <button 
                    onClick={() => setSelectedFilter('electronics')}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all cursor-pointer flex items-center gap-1 ${selectedFilter === 'electronics' ? 'bg-amazon-orange text-neutral-950' : 'bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-neutral-300'}`}
                  >
                    <Zap className="h-3 w-3" /> Travel & Auto
                  </button>
                </div>
              ) : (
                /* V1 Cluttered filter list (no pills, small text) */
                <div className="text-xs text-neutral-400 flex items-center gap-2">
                  <SlidersHorizontal className="h-3.5 w-3.5" /> Filter Policies: 
                  <span className="underline cursor-pointer text-white" onClick={() => setSelectedFilter('all')}>All</span> | 
                  <span className="underline cursor-pointer text-white" onClick={() => setSelectedFilter('prime')}>Direct Buy Only</span> | 
                  <span className="underline cursor-pointer text-white" onClick={() => setSelectedFilter('deals')}>Promos</span>
                </div>
              )}
            </div>

            {/* Product display layout */}
            {version === 'v2' ? (
              /* V2 — Beautiful Decluttered Responsive Grid */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {filteredProducts.map((p) => (
                  <div 
                    key={p.id} 
                    onClick={() => setSelectedProduct(p)}
                    className="bg-neutral-900 border border-neutral-850 rounded-xl overflow-hidden flex flex-col justify-between hover:border-amazon-orange transition-all duration-300 cursor-pointer shadow-lg group relative"
                  >
                    
                    {/* Top banner highlighting policy approval (Anxiety Reducer) */}
                    <div className="bg-[#FF9900]/10 border-b border-[#FF9900]/10 px-3 py-1.5 flex items-center justify-between">
                      <span className="text-[10px] font-bold text-[#FF9900] flex items-center gap-1 uppercase tracking-wider">
                        <Clock className="h-3 w-3" /> {p.delivery}
                      </span>
                      {p.prime && (
                        <span className="text-[9px] bg-sky-500 text-neutral-950 font-black px-1 rounded">DIRECT</span>
                      )}
                    </div>

                    {/* Canvas image visual area */}
                    <div className={`h-40 bg-gradient-to-tr ${p.imageColor} flex items-center justify-center relative`}>
                      <span className="text-5xl filter drop-shadow-md">{p.emoji}</span>
                      
                      {/* Percent badge */}
                      {p.originalPrice && (
                        <span className="absolute bottom-2 left-2 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded">
                          PROMO
                        </span>
                      )}
                    </div>

                    {/* Bottom detail area */}
                    <div className="p-4 flex-grow flex flex-col justify-between space-y-4">
                      <div className="space-y-1.5">
                        <h4 className="text-xs font-bold text-white group-hover:text-amazon-orange transition-colors line-clamp-2 leading-tight">
                          {p.title}
                        </h4>
                        
                        {/* Rating stars */}
                        <div className="flex items-center gap-1 text-[10px] text-amber-400 font-medium">
                          <span className="flex items-center">
                            <Star className="h-3 w-3 fill-current text-[#FF9900]" /> {p.rating}
                          </span>
                          <span className="text-neutral-500">({p.reviews} claims settled)</span>
                        </div>

                        {/* Price tier */}
                        <div className="flex items-baseline gap-2 pt-1">
                          <span className="text-lg font-black text-white">{p.price}</span>
                          {p.originalPrice && (
                            <span className="text-xs text-neutral-500 line-through">{p.originalPrice}</span>
                          )}
                        </div>
                      </div>

                      {/* Explicit Interactive Actions right on card */}
                      <div className="grid grid-cols-2 gap-2 pt-2 border-t border-neutral-850">
                        <button 
                          onClick={(e) => handleAddToCart(e, p.title)}
                          className="py-1.5 bg-neutral-800 hover:bg-neutral-700 text-neutral-200 border border-neutral-750 font-bold rounded-lg text-[10px] transition-colors cursor-pointer"
                        >
                          Get Quote
                        </button>
                        <button 
                          onClick={(e) => handleBuyNow(e, p)}
                          className="py-1.5 bg-amazon-orange hover:opacity-90 text-neutral-950 font-black rounded-lg text-[10px] transition-all cursor-pointer"
                        >
                          Buy Policy
                        </button>
                      </div>

                    </div>
                  </div>
                ))}
              </div>
            ) : (
              /* V1 — Busy, Cluttered layouts, noisy design with no buttons directly on cards */
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {products.map((p) => (
                  <div 
                    key={p.id}
                    className="bg-neutral-900 border border-neutral-850 p-3 flex flex-col justify-between hover:scale-[1.01] transition-transform"
                  >
                    {/* Visual box */}
                    <div className={`h-36 bg-gradient-to-tr ${p.imageColor} flex items-center justify-center relative`}>
                      <span className="text-4xl">{p.emoji}</span>
                      
                      {/* Prime logo floating unaligned */}
                      {p.prime && (
                        <span className="absolute top-1 right-1 text-[8px] bg-blue-600 text-white font-bold p-0.5 rounded">
                          INSTANT DIRECT APPROVAL
                        </span>
                      )}
                    </div>

                    <div className="pt-3 space-y-2">
                      <h4 className="text-[11px] font-bold text-neutral-300 line-clamp-2 leading-tight">
                        {p.title}
                      </h4>

                      <div className="flex items-center gap-2 text-[9px] text-neutral-400">
                        <span>Score: {p.rating} / 5</span>
                        <span>({p.reviews} claims settled)</span>
                      </div>

                      <div className="flex items-baseline gap-2">
                        <span className="text-sm font-bold text-white">{p.price}</span>
                        {p.originalPrice && (
                          <span className="text-[10px] text-neutral-500 line-through">{p.originalPrice}</span>
                        )}
                      </div>

                      {/* Hidden, difficult-to-find delivery details */}
                      <p className="text-[9px] text-neutral-400 border-t border-neutral-800 pt-1.5 italic">
                        {p.delivery} (Licensed & underwritten by FWD SG)
                      </p>

                      {/* No instant checkout buttons. Forces users to navigate in-depth */}
                      <div className="pt-1.5 text-center">
                        <button 
                          onClick={() => setSelectedProduct(p)}
                          className="text-[10px] text-amazon-orange hover:underline font-bold"
                        >
                          View policy benefits sheet ➔
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

          </div>

          {/* Progressive disclosure details Modal (V2: Inline, V1: Simulates page load) */}
          <AnimatePresence>
            {selectedProduct && (
              <div className="absolute inset-0 bg-black/80 z-30 flex items-center justify-center p-4">
                <motion.div 
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0.95, opacity: 0 }}
                  className="bg-neutral-900 border border-neutral-800 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl"
                >
                  
                  {/* Title banner */}
                  <div className="bg-[#232F3E] p-4 flex justify-between items-center text-white border-b border-neutral-800">
                    <span className="text-xs font-bold uppercase text-amazon-orange flex items-center gap-1">
                      <Package className="h-4 w-4" /> Policy Benefits & Coverage
                    </span>
                    <button 
                      onClick={() => {
                        setSelectedProduct(null);
                        setCheckoutTriggered(false);
                      }}
                      className="p-1 rounded-full bg-black/20 hover:bg-black/40 text-neutral-300"
                    >
                      <X className="h-4 w-4" />
                    </button>
                  </div>

                  {!checkoutTriggered ? (
                    /* Detailed specs sheet layout */
                    <div className="p-6 space-y-6">
                      <div className="flex gap-4 items-start">
                        <div className={`p-4 rounded-xl bg-gradient-to-br ${selectedProduct.imageColor} text-4xl`}>
                          {selectedProduct.emoji}
                        </div>
                        <div>
                          <h4 className="text-sm font-bold text-white">{selectedProduct.title}</h4>
                          <p className="text-xs text-[#FF9900] font-semibold mt-1">
                            {selectedProduct.category.toUpperCase()} • {selectedProduct.price}
                          </p>
                        </div>
                      </div>

                      <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-850 space-y-3">
                        <span className="text-xs font-bold text-neutral-400 block uppercase tracking-wider">Policy Coverage Summary</span>
                        <p className="text-xs text-neutral-300 leading-relaxed">
                          {selectedProduct.specs}
                        </p>
                      </div>

                      <div className="bg-green-950/20 border border-green-500/20 p-3 rounded-lg flex items-center gap-2.5">
                        <Clock className="h-4 w-4 text-green-400" />
                        <span className="text-xs text-green-300 font-semibold">{selectedProduct.delivery}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <button 
                          onClick={(e) => {
                            setCartCount(prev => prev + 1);
                            setSelectedProduct(null);
                          }}
                          className="py-3 bg-neutral-800 hover:bg-neutral-700 border border-neutral-700 rounded-xl font-bold text-xs uppercase text-white transition-colors cursor-pointer"
                        >
                          Save Quote
                        </button>
                        <button 
                          onClick={() => setCheckoutTriggered(true)}
                          className="py-3 bg-amazon-orange hover:opacity-90 rounded-xl font-black text-xs uppercase text-neutral-950 transition-all cursor-pointer"
                        >
                          Proceed to Purchase
                        </button>
                      </div>
                    </div>
                  ) : (
                    /* Quick simulated checkout layout */
                    <div className="p-6 space-y-6">
                      <div className="text-center space-y-2">
                        <Check className="h-10 w-10 text-green-400 mx-auto bg-green-500/10 p-2 rounded-full border border-green-500/25" />
                        <h4 className="text-base font-bold text-white">Review & Confirm Coverage</h4>
                        <p className="text-neutral-400 text-xs">Simulating direct policy subscription under Singapore direct-insurer frameworks</p>
                      </div>

                      <div className="border border-neutral-800 rounded-xl p-4 bg-neutral-950 space-y-3 divide-y divide-neutral-850">
                        <div className="pb-2 flex justify-between text-xs">
                          <span className="text-neutral-400">Policyholder Profile</span>
                          <span className="font-semibold text-white">Victor Kit Mei (Default SIN)</span>
                        </div>
                        <div className="py-2.5 flex justify-between text-xs">
                          <span className="text-neutral-400">Payment Gateway</span>
                          <span className="font-semibold text-white">Visa ending in **** 8824</span>
                        </div>
                        <div className="pt-2 flex justify-between text-xs">
                          <span className="text-neutral-400 font-bold">Annualized Premium (incl. GST)</span>
                          <span className="font-black text-amazon-orange text-sm">{selectedProduct.price}</span>
                        </div>
                      </div>

                      <div className="grid grid-cols-2 gap-3 pt-2">
                        <button 
                          onClick={() => setCheckoutTriggered(false)}
                          className="py-3 border border-neutral-800 hover:bg-neutral-800 rounded-xl font-bold text-xs text-neutral-400 hover:text-white transition-all cursor-pointer"
                        >
                          Back to benefits
                        </button>
                        <button 
                          onClick={handleModalCheckout}
                          className="py-3 bg-amazon-orange hover:opacity-95 text-neutral-950 font-black rounded-xl text-xs uppercase tracking-wider transition-all cursor-pointer"
                        >
                          Pay & Issue Policy
                        </button>
                      </div>
                    </div>
                  )}

                </motion.div>
              </div>
            )}
          </AnimatePresence>

        </div>

        {/* Footer / Context Info */}
        <div className="bg-[#232F3E] px-6 py-4 border-t border-neutral-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <div>
            {version === 'v1' ? (
              <span>🔴 Simulates high visual noise: no simple filters, key coverage details buried.</span>
            ) : (
              <span>🟢 Simulates optimized layouts: unified filters, quick-checkout purchase controls, approval priorities.</span>
            )}
          </div>
          <div className="text-neutral-400 font-medium">
            FWD Insurance Usability Case Study
          </div>
        </div>

      </div>
    </div>
  );
}
