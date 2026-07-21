import React, { useState, useEffect } from 'react';
import { 
  X, ArrowLeftRight, Calendar, Users, Check, Undo, Plus, Trash2, HelpCircle, Info, ArrowRight, Search, RotateCcw, AlertTriangle, User, ChevronRight, Award
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SiaSimulatorProps {
  version: 'v1' | 'v2';
  onClose: () => void;
}

interface FlightLeg {
  id: string;
  from: string;
  to: string;
  date: string;
}

export default function SiaSimulator({ version, onClose }: SiaSimulatorProps) {
  // State variables for booking flow
  const [tripType, setTripType] = useState<'return' | 'oneway' | 'multicity'>(version === 'v2' ? 'return' : 'return');
  const [from, setFrom] = useState('Digital & Technology');
  const [to, setTo] = useState('Artificial Intelligence in Business');
  const [departDate, setDepartDate] = useState('2026-07-22');
  const [returnDate, setReturnDate] = useState('2026-07-29');
  const [cabinClass, setCabinClass] = useState('Economy');
  const [passengers, setPassengers] = useState(1);
  
  // Undo capability state (V2)
  const [history, setHistory] = useState<any[]>([]);
  const [showUndoBanner, setShowUndoBanner] = useState(false);
  const [undoMessage, setUndoMessage] = useState('');

  // V1 collapse widget state
  const [isV1WidgetOpen, setIsV1WidgetOpen] = useState(true);

  // V2 multi-city legs
  const [legs, setLegs] = useState<FlightLeg[]>([
    { id: '1', from: 'Technology Faculty', to: 'AI in Business Masterclass', date: '2026-07-22' },
    { id: '2', from: 'Business School', to: 'Executive Leadership Seminar', date: '2026-07-29' }
  ]);

  // V2 help drawer state
  const [isHelpOpen, setIsHelpOpen] = useState(false);

  // Results screen state
  const [searchTriggered, setSearchTriggered] = useState(false);
  const [isSearching, setIsSearching] = useState(false);

  // Function to capture state for undo (V2)
  const saveToHistory = (message: string, currentSnapshot: any) => {
    if (version !== 'v2') return;
    setHistory(prev => [...prev, currentSnapshot]);
    setUndoMessage(message);
    setShowUndoBanner(true);
    // Auto hide undo banner after 8 seconds
    const timer = setTimeout(() => {
      setShowUndoBanner(false);
    }, 8000);
    return () => clearTimeout(timer);
  };

  const getSnapshot = () => ({
    tripType, from, setTo: to, departDate, returnDate, cabinClass, passengers, legs: [...legs]
  });

  const handleUndo = () => {
    if (history.length === 0) return;
    const previous = history[history.length - 1];
    setTripType(previous.tripType);
    setFrom(previous.from);
    setTo(previous.setTo);
    setDepartDate(previous.departDate);
    setReturnDate(previous.returnDate);
    setCabinClass(previous.cabinClass);
    setPassengers(previous.passengers);
    setLegs(previous.legs);
    
    // Pop history
    setHistory(prev => prev.slice(0, -1));
    setShowUndoBanner(false);
  };

  // Safe state changes that trigger undo backup
  const updateFrom = (val: string) => {
    saveToHistory(`Changed departure from "${from}" to "${val}"`, getSnapshot());
    setFrom(val);
  };

  const updateTo = (val: string) => {
    saveToHistory(`Changed destination from "${to}" to "${val}"`, getSnapshot());
    setTo(val);
  };

  const updateCabin = (val: string) => {
    saveToHistory(`Switched cabin class to "${val}"`, getSnapshot());
    setCabinClass(val);
  };

  const clearForm = () => {
    if (version === 'v2') {
      saveToHistory(`Cleared search form`, getSnapshot());
      setFrom('');
      setTo('');
      setDepartDate('');
      setReturnDate('');
      setCabinClass('Economy');
      setPassengers(1);
    } else {
      // In V1, we clear without undo option
      setFrom('');
      setTo('');
      setDepartDate('');
      setReturnDate('');
      setCabinClass('Economy');
      setPassengers(1);
    }
  };

  // V1 collapse action
  const handleV1CloseWidget = () => {
    setIsV1WidgetOpen(false);
    // Typical annoying UX: completely deletes user state when closed!
    setFrom('Digital & Technology');
    setTo('Artificial Intelligence in Business');
    setDepartDate('2026-07-22');
    setReturnDate('2026-07-29');
    setCabinClass('Economy');
    setPassengers(1);
  };

  // Inline Validation checks
  const isDateInvalid = returnDate && departDate && new Date(returnDate) < new Date(departDate);

  const triggerSearch = () => {
    if (version === 'v1' && isDateInvalid) {
      // Annoying full page alert in V1
      alert("ERROR: Course Start Date cannot be after End Date! All progress has been reset.");
      setFrom('Digital & Technology');
      setTo('Artificial Intelligence in Business');
      setDepartDate('2026-07-22');
      setReturnDate('2026-07-29');
      return;
    }
    
    setIsSearching(true);
    setTimeout(() => {
      setIsSearching(false);
      setSearchTriggered(true);
    }, 1500);
  };

  return (
    <div className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 overflow-y-auto p-4 md:p-8 flex items-center justify-center">
      <div className="bg-neutral-900 w-full max-w-5xl rounded-2xl border border-neutral-800 overflow-hidden flex flex-col shadow-2xl relative max-h-[92vh]">
        
        {/* Header */}
        <div className="flex items-center justify-between bg-sia-blue px-6 py-4 border-b border-neutral-800 text-white">
          <div className="flex items-center gap-3">
            <span className="text-xl font-bold tracking-wider text-[#FFB81C]">SMU ACADEMY</span>
            <div className="h-4 w-px bg-white/30" />
            <h4 className="text-sm font-semibold tracking-wide uppercase opacity-90 hidden sm:inline-block">Course Sandbox</h4>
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
        <div className="flex-grow overflow-y-auto p-6 bg-neutral-950 text-neutral-200 relative">
          
          {/* Active Undo Banner for V2 */}
          <AnimatePresence>
            {version === 'v2' && showUndoBanner && (
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="absolute top-4 left-6 right-6 bg-emerald-950/90 border border-emerald-500/30 rounded-xl px-4 py-3 flex items-center justify-between z-10 shadow-lg text-emerald-200 text-sm"
              >
                <div className="flex items-center gap-2">
                  <Undo className="h-4 w-4 text-emerald-400" />
                  <span>{undoMessage}</span>
                </div>
                <button 
                  onClick={handleUndo}
                  className="font-bold text-xs uppercase bg-emerald-500 text-neutral-950 px-3 py-1.5 rounded-lg hover:bg-emerald-400 transition-colors cursor-pointer"
                >
                  Undo Action
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {!searchTriggered ? (
            <div className="max-w-3xl mx-auto py-4">
              
              {/* Header inside mockup */}
              <div className="text-center mb-8">
                <h1 className="text-2xl font-bold tracking-tight text-white">Select Your SMU Academy Course</h1>
                <p className="text-neutral-400 text-sm mt-1">Unlock continuous learning opportunities with professional certifications.</p>
              </div>

              {/* Booking Widget Wrapper */}
              <div className="bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-xl">
                
                {/* V1 collapsible widget banner */}
                {version === 'v1' && !isV1WidgetOpen && (
                  <div className="p-8 text-center">
                    <AlertTriangle className="h-8 w-8 text-amber-500 mx-auto mb-2" />
                    <p className="text-neutral-300 font-medium">Course selection widget has been closed.</p>
                    <p className="text-neutral-500 text-xs mt-1">Classmate Feedback: "Accidentally clicking close destroyed my active search fields!"</p>
                    <button 
                      onClick={() => setIsV1WidgetOpen(true)}
                      className="mt-4 px-4 py-2 bg-sia-blue text-white rounded-lg text-sm font-semibold hover:opacity-90 transition-all cursor-pointer"
                    >
                      Open Course Search Again
                    </button>
                  </div>
                )}

                {/* Main Widget form */}
                {(version === 'v2' || (version === 'v1' && isV1WidgetOpen)) && (
                  <div>
                    {/* Top tab bars */}
                    <div className="flex border-b border-neutral-800 justify-between items-center bg-neutral-900/50 px-4">
                      <div className="flex gap-1 py-3">
                        <button 
                          onClick={() => setTripType('return')}
                          className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${tripType === 'return' ? 'bg-[#FFB81C] text-neutral-950' : 'text-neutral-400 hover:text-white'}`}
                        >
                          Single Course
                        </button>
                        <button 
                          onClick={() => setTripType('oneway')}
                          className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer ${tripType === 'oneway' ? 'bg-[#FFB81C] text-neutral-950' : 'text-neutral-400 hover:text-white'}`}
                        >
                          Professional Cert
                        </button>
                        
                        {/* Multi city tab */}
                        <button 
                          onClick={() => {
                            if (version === 'v2') {
                              setTripType('multicity');
                            } else {
                              alert("Multi-module is disabled. Classic replica does not support modular learning paths.");
                            }
                          }}
                          className={`px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all cursor-pointer relative ${tripType === 'multicity' ? 'bg-[#FFB81C] text-neutral-950' : 'text-neutral-400 hover:text-white'} ${version === 'v1' ? 'opacity-40 cursor-not-allowed' : ''}`}
                        >
                          Modular Path
                          {version === 'v1' && (
                            <span className="absolute -top-1 -right-1 px-1 py-0.5 bg-neutral-800 text-[8px] text-neutral-400 rounded">V2</span>
                          )}
                        </button>
                      </div>

                      {/* V1 Close button */}
                      {version === 'v1' ? (
                        <button 
                          onClick={handleV1CloseWidget}
                          className="text-xs text-neutral-500 hover:text-neutral-300 flex items-center gap-1 px-3 py-1 border border-neutral-800 rounded-lg hover:border-neutral-700 transition-all cursor-pointer"
                        >
                          <X className="h-3 w-3" /> Close Widget
                        </button>
                      ) : (
                        <button 
                          onClick={() => setIsHelpOpen(true)}
                          className="text-xs text-[#FFB81C] hover:text-amber-300 flex items-center gap-1.5 px-3 py-1.5 bg-[#FFB81C]/10 border border-[#FFB81C]/20 rounded-lg transition-all cursor-pointer"
                        >
                          <HelpCircle className="h-3.5 w-3.5" /> Sponsorship & Subsidy Help
                        </button>
                      )}
                    </div>

                    {/* Form Inputs Container */}
                    <div className="p-6 space-y-6">
                      
                      {tripType !== 'multicity' ? (
                        /* Standard Return / Oneway Input Grid */
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          
                          {/* Departure Airport */}
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest block">Discipline / Faculty</label>
                            <div className="relative">
                              <input 
                                type="text"
                                value={from}
                                onChange={(e) => updateFrom(e.target.value)}
                                className="w-full bg-neutral-950 border border-neutral-800 focus:border-[#FFB81C] focus:ring-0 rounded-xl px-4 py-3 text-sm text-white"
                                placeholder="e.g. Digital & Technology"
                              />
                            </div>
                          </div>

                          {/* Destination Airport */}
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest block">Course / Specialisation</label>
                            <div className="relative">
                              <input 
                                type="text"
                                value={to}
                                onChange={(e) => updateTo(e.target.value)}
                                className="w-full bg-neutral-950 border border-neutral-800 focus:border-[#FFB81C] focus:ring-0 rounded-xl px-4 py-3 text-sm text-white"
                                placeholder="e.g. AI & Machine Learning"
                              />
                            </div>
                          </div>

                          {/* Date Pickers */}
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest block">Course Start Date</label>
                            <div className="relative">
                              <input 
                                type="date"
                                value={departDate}
                                onChange={(e) => setDepartDate(e.target.value)}
                                className="w-full bg-neutral-950 border border-neutral-800 focus:border-[#FFB81C] focus:ring-0 rounded-xl px-4 py-3 text-sm text-white"
                              />
                            </div>
                          </div>

                          {/* Return Date Picker */}
                          <div className="space-y-1.5">
                            <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest block">Course End Date</label>
                            <div className="relative">
                              <input 
                                type="date"
                                value={returnDate}
                                onChange={(e) => setReturnDate(e.target.value)}
                                disabled={tripType === 'oneway'}
                                className={`w-full bg-neutral-950 border rounded-xl px-4 py-3 text-sm text-white ${tripType === 'oneway' ? 'opacity-40 cursor-not-allowed border-neutral-900' : 'border-neutral-800 focus:border-[#FFB81C] focus:ring-0'} ${version === 'v2' && isDateInvalid ? 'border-red-500 focus:border-red-500' : ''}`}
                              />
                            </div>
                            
                            {/* Inline validation exclusive to V2 */}
                            {version === 'v2' && isDateInvalid && (
                              <motion.span 
                                initial={{ opacity: 0, y: -5 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-xs text-red-400 font-medium flex items-center gap-1 mt-1.5"
                              >
                                <AlertTriangle className="h-3 w-3" /> Return date must be after departure date.
                              </motion.span>
                            )}
                          </div>

                        </div>
                      ) : (
                        /* Multi-City Leg Builder (Exclusive to V2) */
                        <div className="space-y-4">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold text-neutral-400 uppercase tracking-widest">Multi-City Leg Schedule</span>
                            <span className="text-xs text-[#FFB81C]">Leg limit: 4 flights max</span>
                          </div>
                          
                          <div className="space-y-3">
                            {legs.map((leg, index) => (
                              <div key={leg.id} className="grid grid-cols-1 md:grid-cols-12 gap-3 p-3 bg-neutral-950 rounded-xl border border-neutral-800 items-end">
                                <div className="md:col-span-1 text-center md:text-left text-xs font-bold text-[#FFB81C] pb-2 md:pb-3">
                                  #0{index + 1}
                                </div>
                                <div className="md:col-span-4 space-y-1">
                                  <label className="text-[10px] font-bold text-neutral-500 uppercase">From</label>
                                  <input 
                                    type="text"
                                    value={leg.from}
                                    onChange={(e) => {
                                      const updated = [...legs];
                                      updated[index].from = e.target.value;
                                      setLegs(updated);
                                    }}
                                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-[#FFB81C] rounded-lg px-3 py-1.5 text-xs text-white"
                                  />
                                </div>
                                <div className="md:col-span-4 space-y-1">
                                  <label className="text-[10px] font-bold text-neutral-500 uppercase">To</label>
                                  <input 
                                    type="text"
                                    value={leg.to}
                                    onChange={(e) => {
                                      const updated = [...legs];
                                      updated[index].to = e.target.value;
                                      setLegs(updated);
                                    }}
                                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-[#FFB81C] rounded-lg px-3 py-1.5 text-xs text-white"
                                  />
                                </div>
                                <div className="md:col-span-2 space-y-1">
                                  <label className="text-[10px] font-bold text-neutral-500 uppercase">Date</label>
                                  <input 
                                    type="date"
                                    value={leg.date}
                                    onChange={(e) => {
                                      const updated = [...legs];
                                      updated[index].date = e.target.value;
                                      setLegs(updated);
                                    }}
                                    className="w-full bg-neutral-900 border border-neutral-800 focus:border-[#FFB81C] rounded-lg px-3 py-1.5 text-xs text-white"
                                  />
                                </div>
                                <div className="md:col-span-1 flex justify-center pb-1">
                                  {legs.length > 2 && (
                                    <button 
                                      onClick={() => {
                                        saveToHistory(`Removed leg #${index + 1}`, getSnapshot());
                                        setLegs(legs.filter(l => l.id !== leg.id));
                                      }}
                                      className="p-1.5 bg-red-950/40 border border-red-500/20 rounded-lg hover:bg-red-900/40 text-red-400 transition-colors cursor-pointer"
                                    >
                                      <Trash2 className="h-3.5 w-3.5" />
                                    </button>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>

                          {legs.length < 4 && (
                            <button 
                              onClick={() => {
                                saveToHistory(`Added new flight leg`, getSnapshot());
                                const newId = Math.random().toString();
                                const lastLeg = legs[legs.length - 1];
                                setLegs([...legs, {
                                  id: newId,
                                  from: lastLeg ? lastLeg.to : '',
                                  to: '',
                                  date: lastLeg ? lastLeg.date : '2026-07-30'
                                }]);
                              }}
                              className="flex items-center gap-1.5 text-xs text-white bg-neutral-800 border border-neutral-700 hover:bg-neutral-700 px-3 py-2 rounded-lg transition-colors font-semibold cursor-pointer"
                            >
                              <Plus className="h-3.5 w-3.5 text-[#FFB81C]" /> Add flight leg
                            </button>
                          )}
                        </div>
                      )}

                      {/* Cabin and Passenger select */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                        
                        {/* Cabin Class Selection */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest block">Sponsorship Tier</label>
                          <select 
                            value={cabinClass}
                            onChange={(e) => updateCabin(e.target.value)}
                            className="w-full bg-neutral-950 border border-neutral-800 focus:border-[#FFB81C] focus:ring-0 rounded-xl px-4 py-3 text-sm text-white"
                          >
                            <option value="Economy">Self-Sponsored Learner</option>
                            <option value="Premium Economy">SME Sponsored (Up to 90% Subsidy)</option>
                            <option value="Business">Non-SME Corporate Sponsored</option>
                            <option value="First">SMU Alumnus (20% Priority Discount)</option>
                            <option value="Suite">SMU Postgraduate Fellow (Excl. Grants)</option>
                          </select>
                        </div>

                        {/* Passenger Count Selection */}
                        <div className="space-y-1.5">
                          <label className="text-xs font-bold text-neutral-400 uppercase tracking-widest block">Learners / Seats</label>
                          <div className="flex items-center bg-neutral-950 border border-neutral-800 rounded-xl px-2">
                            <button 
                              onClick={() => {
                                if (passengers > 1) {
                                  saveToHistory(`Reduced learners count`, getSnapshot());
                                  setPassengers(p => p - 1);
                                }
                              }}
                              disabled={passengers <= 1}
                              className="px-3 py-3 text-lg font-bold text-neutral-400 hover:text-white disabled:opacity-30 disabled:hover:text-neutral-400 cursor-pointer"
                            >
                              -
                            </button>
                            <div className="flex-grow text-center text-sm font-semibold text-white">
                              {passengers} {passengers === 1 ? 'Learner' : 'Learners'}
                            </div>
                            <button 
                              onClick={() => {
                                if (passengers < 9) {
                                  saveToHistory(`Increased learners count`, getSnapshot());
                                  setPassengers(p => p + 1);
                                }
                              }}
                              disabled={passengers >= 9}
                              className="px-3 py-3 text-lg font-bold text-neutral-400 hover:text-white disabled:opacity-30 disabled:hover:text-neutral-400 cursor-pointer"
                            >
                              +
                            </button>
                          </div>
                        </div>

                      </div>

                      {/* Action buttons (Clear and Search) */}
                      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-neutral-850">
                        <button 
                          onClick={clearForm}
                          className="px-4 py-3 border border-neutral-800 hover:bg-neutral-800 text-neutral-300 rounded-xl text-xs font-bold uppercase tracking-widest transition-all cursor-pointer"
                        >
                          Clear Form
                        </button>
                        
                        <button 
                          onClick={triggerSearch}
                          disabled={isSearching || (version === 'v2' && isDateInvalid)}
                          className="flex-grow bg-sia-blue hover:opacity-95 text-white font-bold text-xs uppercase tracking-widest py-3 px-6 rounded-xl flex items-center justify-center gap-2 transition-all disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer shadow-lg"
                        >
                          {isSearching ? (
                            <span className="flex items-center gap-2">
                              <span className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full" /> Searching course syllabus...
                            </span>
                          ) : (
                            <>
                              Search Courses <Search className="h-4 w-4 text-[#FFB81C]" />
                            </>
                          )}
                        </button>
                      </div>

                    </div>
                  </div>
                )}

              </div>
            </div>
          ) : (
            /* Mock Flight Results view when Search completes */
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="max-w-3xl mx-auto py-4 space-y-6"
            >
              <div className="flex items-center justify-between border-b border-neutral-800 pb-4">
                <div>
                  <h3 className="text-lg font-bold text-white">Available Courses Matching Your Search</h3>
                  <p className="text-neutral-400 text-xs mt-0.5">
                    {tripType === 'multicity' ? `${legs.length} Modular Path` : `${from} ➔ ${to}`} • {cabinClass} • {passengers} Learner{passengers > 1 ? 's' : ''}
                  </p>
                </div>
                <button 
                  onClick={() => setSearchTriggered(false)}
                  className="text-xs bg-neutral-800 text-neutral-300 hover:text-white px-3 py-1.5 rounded-lg border border-neutral-700 transition-all cursor-pointer flex items-center gap-1"
                >
                  <RotateCcw className="h-3 w-3" /> Search Again
                </button>
              </div>

              {/* Mock flights list */}
              <div className="space-y-4">
                {[
                  { id: 'SMU-AI-501', depTime: '09:00', arrTime: '17:00', duration: '36 Hours', type: 'Part-time', price: '$1,840', code: 'SMU City Campus Sem 1' },
                  { id: 'SMU-FIN-302', depTime: '13:00', arrTime: '18:00', duration: '24 Hours', type: 'Weekend Intensive', price: '$2,150', code: 'SMU Administration Building' },
                  { id: 'SMU-AGL-404', depTime: '18:30', arrTime: '21:30', duration: '18 Hours', type: 'Evening Cohort', price: '$1,920', code: 'SMU Connexion Lab 2' }
                ].map((flight) => (
                  <div key={flight.id} className="bg-neutral-900 border border-neutral-800 rounded-xl p-5 hover:border-[#FFB81C] transition-all flex flex-col md:flex-row justify-between items-center gap-4">
                    <div className="flex items-center gap-4 w-full md:w-auto">
                      <div className="p-3 bg-sia-blue/20 rounded-lg text-[#FFB81C] font-bold text-xs border border-sia-blue/30 text-center">
                        <Award className="h-4 w-4 mx-auto mb-1" />
                        {flight.id}
                      </div>
                      <div>
                        <div className="flex items-center gap-3 text-white font-semibold">
                          <span>{flight.depTime}</span>
                          <ArrowRight className="h-3.5 w-3.5 text-neutral-500" />
                          <span>{flight.arrTime}</span>
                        </div>
                        <div className="text-xs text-neutral-400 mt-1">
                          {flight.duration} • {flight.type}
                        </div>
                        <div className="text-[10px] font-mono text-neutral-500 mt-0.5">
                          Conducted at {flight.code}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-6 justify-between w-full md:w-auto border-t border-neutral-800 md:border-t-0 pt-4 md:pt-0">
                      <div className="text-left md:text-right">
                        <div className="text-xs text-neutral-400">Nett Course Fee</div>
                        <div className="text-xl font-bold text-white">{flight.price} <span className="text-xs text-neutral-400 font-normal">/ SGD</span></div>
                      </div>
                      <button 
                        onClick={() => alert(`Enrollment submitted! Thank you for choosing SMU Academy. Your training grant status will be processed. (Simulated registration successfully completed)`)}
                        className="bg-[#FFB81C] hover:bg-amber-400 text-neutral-950 font-bold text-xs uppercase px-4 py-2.5 rounded-lg transition-all cursor-pointer"
                      >
                        Enroll Course
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {/* V2 Help Drawer overlay */}
          <AnimatePresence>
            {version === 'v2' && isHelpOpen && (
              <div className="absolute inset-0 bg-black/60 z-30 flex justify-end">
                <motion.div 
                  initial={{ x: '100%' }}
                  animate={{ x: 0 }}
                  exit={{ x: '100%' }}
                  transition={{ type: 'spring', damping: 25 }}
                  className="w-full max-w-md bg-neutral-900 border-l border-neutral-800 h-full p-6 flex flex-col justify-between overflow-y-auto text-neutral-200"
                >
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-neutral-850 pb-4">
                      <h4 className="font-bold text-lg text-white flex items-center gap-2">
                        <Info className="h-5 w-5 text-[#FFB81C]" /> Sponsorship & Subsidy Guide
                      </h4>
                      <button 
                        onClick={() => setIsHelpOpen(false)}
                        className="p-1 rounded-full hover:bg-neutral-800 text-neutral-400 hover:text-white cursor-pointer"
                      >
                        <X className="h-4 w-4" />
                      </button>
                    </div>

                    {/* Cabin Details content */}
                    <div className="space-y-4">
                      <div>
                        <span className="text-xs font-bold text-[#FFB81C] uppercase tracking-wider block">SME Sponsored Support</span>
                        <p className="text-xs text-neutral-400 mt-1">
                          Up to 90% funding support for SG citizens and PRs employed by small and medium enterprises. Enhanced Training Support for SMEs applies.
                        </p>
                      </div>
                      <div className="h-px bg-neutral-800/60" />
                      <div>
                        <span className="text-xs font-bold text-[#FFB81C] uppercase tracking-wider block">Self-Sponsored Learner</span>
                        <p className="text-xs text-neutral-400 mt-1">
                          Eligible for SkillsFuture Credit (Base and Mid-Career) to offset fees. Nett fee payment option with flexible installment plans.
                        </p>
                      </div>
                      <div className="h-px bg-neutral-800/60" />
                      <div>
                        <span className="text-xs font-bold text-[#FFB81C] uppercase tracking-wider block">SMU Alumnus Benefit</span>
                        <p className="text-xs text-neutral-400 mt-1">
                          Enjoy a guaranteed 20% discount on all non-subsidised short course fees. Requires validation of SMU Alumni virtual card.
                        </p>
                      </div>
                      <div className="h-px bg-neutral-800/60" />
                      <div>
                        <span className="text-xs font-bold text-[#FFB81C] uppercase tracking-wider block">Corporate Group Training</span>
                        <p className="text-xs text-neutral-400 mt-1">
                          Customized curriculum design and private cohort sizes of 15+ learners. In-house venue hosting or digital interactive classrooms.
                        </p>
                      </div>
                    </div>
                  </div>

                  <button 
                    onClick={() => setIsHelpOpen(false)}
                    className="w-full bg-neutral-850 text-white font-bold text-xs uppercase py-3 border border-neutral-700 hover:bg-neutral-800 rounded-lg transition-colors cursor-pointer text-center mt-6"
                  >
                    Close Help Guide
                  </button>
                </motion.div>
              </div>
            )}
          </AnimatePresence>

        </div>

        {/* Footer / Context Info */}
        <div className="bg-neutral-950 px-6 py-4 border-t border-neutral-850 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-500">
          <div>
            {version === 'v1' ? (
              <span>🔴 Simulates original SMU Academy registration friction.</span>
            ) : (
              <span>🟢 Simulates classmate-suggested improvements (Undo, inline alerts, modular paths).</span>
            )}
          </div>
          <div className="text-neutral-400 font-medium">
            SMU Academy Usability Case Study
          </div>
        </div>

      </div>
    </div>
  );
}
