import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Search, MapPin, Zap, X, ArrowRight } from 'lucide-react';
import { Input } from '../../components/ui/input';
import { Button } from '../../components/ui/button';
import { useData } from '../../contexts/DataContext';
import { supabase } from '../../lib/supabase';
import type { Project, Partner } from '../../types';

export default function SearchSection() {
  const [query, setQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Project[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const { projects, fetchProjects } = useData();
  const navigate = useNavigate();
  
  const [partners, setPartners] = useState<Partner[]>([]);
  const [partnerRepeatCount, setPartnerRepeatCount] = useState(3);
  const partnersContainerRef = useRef<HTMLDivElement>(null);
  const partnersAnimationRef = useRef<number | null>(null);
  const partnersScrollPositionRef = useRef(0);
  const isPartnersPausedRef = useRef(false);

  useEffect(() => {
    fetchProjects();
    const fetchPartners = async () => {
      if (!supabase) return;
      try {
        const { data, error } = await supabase.from('partners').select('*').order('created_at', { ascending: false });
        if (error) throw error;
        setPartners((data as Partner[]) || []);
      } catch (err) {
        console.error('Error fetching partners:', err);
      }
    };
    fetchPartners();
  }, [fetchProjects]);

  useEffect(() => {
  const handleClickOutside = (e: MouseEvent) => {
    if (!(e.target as HTMLElement).closest('.search-container')) {
      setShowSuggestions(false);
    }
  };
  document.addEventListener('click', handleClickOutside);
  return () => document.removeEventListener('click', handleClickOutside);
}, []);

  const validPartners = partners.filter((p) => Boolean(p.image_url));

  useEffect(() => {
    if (validPartners.length === 0) return;
    const updateCount = () => {
      const cardWidth = window.innerWidth < 640 ? 164 : 198;
      const gap = 16;
      const singleSetWidth = (cardWidth + gap) * validPartners.length;
      const needed = Math.ceil((window.innerWidth * 2) / singleSetWidth) + 1;
      setPartnerRepeatCount(Math.max(3, needed));
    };
    updateCount();
    window.addEventListener('resize', updateCount);
    return () => window.removeEventListener('resize', updateCount);
  }, [validPartners.length]);

  useEffect(() => {
    if (validPartners.length === 0 || !partnersContainerRef.current) return;
    const container = partnersContainerRef.current;
    const loopSeconds = 15; 
    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      if (!isPartnersPausedRef.current) {
        const cardWidth = window.innerWidth < 640 ? 164 : 198;
        const gap = 16;
        const singleSetWidth = (cardWidth + gap) * validPartners.length;
        const deltaTime = currentTime - lastTime;
        const pixelsPerMs = singleSetWidth / (loopSeconds * 1000);
        
        if (pixelsPerMs > 0) {
          partnersScrollPositionRef.current += deltaTime * pixelsPerMs;
          if (partnersScrollPositionRef.current >= singleSetWidth) {
            partnersScrollPositionRef.current %= singleSetWidth;
          }
          container.style.transform = `translate3d(-${partnersScrollPositionRef.current}px, 0, 0)`;
        }
      }
      lastTime = currentTime;
      partnersAnimationRef.current = requestAnimationFrame(animate);
    };
    partnersAnimationRef.current = requestAnimationFrame(animate);
    return () => { if (partnersAnimationRef.current) cancelAnimationFrame(partnersAnimationRef.current); };
  }, [validPartners.length, partnerRepeatCount]);

  useEffect(() => {
    if (query.length < 2) { setSuggestions([]); return; }
    const filtered = projects.filter((p) =>
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.city.toLowerCase().includes(query.toLowerCase()) ||
      p.capacity_kw.toString().includes(query)
    );
    setSuggestions(filtered);
  }, [query, projects]);

  const handleSearch = useCallback(() => {
    setShowSuggestions(false);
    navigate(`/projects?search=${encodeURIComponent(query)}`);
  }, [query, navigate]);

  const handleSuggestionClick = useCallback((project: Project) => {
    setShowSuggestions(false);
    navigate(`/projects/${project.id}`);
  }, [navigate]);

  const clearSearch = useCallback(() => {
    setQuery('');
    setSuggestions([]);
    setShowSuggestions(false);
  }, []);

  const handleKeyDown = (e: React.KeyboardEvent) => { if (e.key === 'Enter') handleSearch(); };
  const uniqueCities = [...new Set(projects.map((p) => p.city))].slice(0, 5);

  return (
    <section className="relative py-20 sm:py-32 bg-[#062c24] overflow-visible">
      {/* Background Glows */}
     <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none overflow-hidden">
    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-emerald-500/10 blur-[120px]" />
    <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-lime-500/10 blur-[120px]" />
  </div>

      <div className="relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl sm:text-6xl font-black text-white mb-6 tracking-tight">
            Find Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400">Solar Solution</span>
          </h2>
          <p className="text-lg text-slate-400 font-medium max-w-xl mx-auto leading-relaxed">
            Discover clean energy installations across the country. Search by project, city, or capacity.
          </p>
        </div>

        {/* --- FIXED SEARCH AND DROPDOWN WRAPPER --- */}
        {/* Search Bar Container */}
<div className="relative max-w-4xl mx-auto transition-all duration-500 ease-in-out">
  <div className="group relative">
    <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 to-lime-500 rounded-[2.5rem] blur opacity-20 group-focus-within:opacity-40 transition duration-1000"></div>
    <div className="relative rounded-[2.2rem] border border-white/10 bg-slate-900/90 backdrop-blur-2xl p-3 shadow-2xl">
      <div className="flex flex-col sm:flex-row items-center gap-3 p-1">
        <div className="flex-1 flex items-center w-full px-4 gap-3 bg-white/5 rounded-2xl border border-white/5 focus-within:border-emerald-500/50 transition-all">
          <Search className="w-6 h-6 text-emerald-400 shrink-0" />
          <Input
            type="text"
            placeholder="Where is your next project?"
            value={query}
            onChange={(e) => { setQuery(e.target.value); setShowSuggestions(true); }}
            onFocus={() => setShowSuggestions(true)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent border-0 text-white placeholder:text-slate-500 focus-visible:ring-0 h-14 text-lg font-semibold"
          />
          {query && (
            <button onClick={clearSearch} className="p-2 text-slate-500 hover:text-emerald-400 transition-colors">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
        <Button onClick={handleSearch} className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-lime-500 text-slate-950 hover:scale-[1.02] rounded-2xl px-10 h-14 text-base font-black shadow-xl border-0">
          Search
        </Button>
      </div>
    </div>
  </div>

  {/* --- THE EXPANDABLE SECTION --- */}
{/* --- FLOATING SUGGESTIONS (Limited to 4 visible items) --- */}
{showSuggestions && suggestions.length > 0 && (
  <div className="absolute top-[calc(100%+0.5rem)] left-0 right-0 z-[100] transition-all duration-300 ease-out origin-top overflow-hidden rounded-[2rem] border border-emerald-500/30 bg-[#0b1215] shadow-[0_30px_70px_rgba(0,0,0,0.9)]">
    
    {/* Scrollable Container - Height tuned for exactly 4 items */}
   <div className="p-2 max-h-[320px] overflow-y-auto scroll-smooth
  [&::-webkit-scrollbar]:w-1
  [&::-webkit-scrollbar-track]:bg-transparent 
  [&::-webkit-scrollbar-thumb]:rounded-full
  [&::-webkit-scrollbar-thumb]:bg-emerald-500/20
  hover:[&::-webkit-scrollbar-thumb]:bg-emerald-500/40">
      
      {suggestions.map((project) => (
        <button 
          key={project.id} 
          onClick={() => handleSuggestionClick(project)} 
          className="group flex w-full items-center gap-4 rounded-2xl border border-transparent p-3.5 transition-all duration-200 hover:border-emerald-500/10 hover:bg-emerald-500/5 mb-0.5"
        >
          {/* Icon with Neon Glow */}
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-500/20 bg-emerald-500/10 transition-all group-hover:bg-emerald-500/20">
            <Zap className="h-5 w-5 text-emerald-400" />
          </div>

          <div className="flex-1 text-left">
            <div className="text-lg font-bold text-white transition-colors group-hover:text-emerald-400 truncate">
              {project.title}
            </div>
            <div className="mt-0.5 flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-500">
              <MapPin className="h-3 w-3 text-emerald-600" />
              {project.city}
              <span className="text-slate-800">•</span>
              <span className="text-lime-400 font-bold">{project.capacity_kw} kW</span>
            </div>
          </div>

          <ArrowRight className="h-4 w-4 text-slate-700 transition-all group-hover:translate-x-1 group-hover:text-emerald-400" />
        </button>
      ))}
    </div>
    

    {/* View All Results Footer */}
    <Link 
      to="/projects" 
      className="flex items-center justify-center border-t border-white/5 bg-white/[0.02] py-4 text-[10px] font-black uppercase tracking-[0.4em] text-emerald-500/60 transition-all hover:bg-emerald-500/10 hover:text-emerald-400"
    >
      View All Results
    </Link>
  </div>
)}
</div>


        {/* Quick Filters */}
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {uniqueCities.map((city) => (
            <button key={city} onClick={() => navigate(`/projects?city=${city}`)} className="px-5 py-2 rounded-full text-xs font-black uppercase tracking-widest bg-white/5 border border-white/10 text-slate-400 hover:bg-emerald-500 hover:text-slate-950 transition-all">
              {city}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}




        {/* 2. ADDED PARTNERS UI HERE */}
