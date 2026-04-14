import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Zap, Leaf, TrendingUp } from 'lucide-react';
import { Button } from '../../components/ui/button';
import { supabase } from '../../lib/supabase';

// ---------------------------------------------------------
// Animated Counter Component
// ---------------------------------------------------------
function AnimatedCounter({ value, duration = 2500 }: { value: string, duration?: number }) {
  const [count, setCount] = useState(0);

  // Smart Regex to separate prefix (₹), number (50), and suffix (Cr+)
  const match = String(value).match(/^(\D*)(\d+(?:\.\d+)?)(\D*)$/);
  const prefix = match ? match[1] : '';
  const targetNumber = match ? parseFloat(match[2]) : 0;
  const suffix = match ? match[3] : String(value);

  // The counting animation logic
  useEffect(() => {
    // If there is no number found in the string, do nothing
    if (!match) return;

    let startTime: number | null = null;
    let animationFrameId: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      
      // Calculate how much time has passed (0.0 to 1.0)
      const progress = Math.min((timestamp - startTime) / duration, 1);
      
      // Easing function for a smooth slow-down at the end
      const easeOut = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress);
      setCount(targetNumber * easeOut);

      // Keep animating if we haven't reached 100% (1.0)
      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(animate);
      } else {
        setCount(targetNumber); // Force exact target at the end so it stops completely
      }
    };

    // Start the animation loop
    animationFrameId = window.requestAnimationFrame(animate);

    // Cleanup: Stops the animation if the component unmounts
    return () => window.cancelAnimationFrame(animationFrameId);
    
    // CRITICAL FIX: Only depend on 'value' and 'duration'. 
    // Do NOT put 'match' or 'targetNumber' here to prevent the infinite loop!
  }, [value, duration]); 

  // If it's pure text and no numbers, just render the text
  if (!match) return <span>{value}</span>;

  return (
    <span className="tabular-nums">
      {prefix}{Math.round(count)}{suffix}
    </span>
  );
}
// ---------------------------------------------------------
// Main Hero Component
// ---------------------------------------------------------
interface Partner {
  id: string;
  image_url: string;
  created_at: string;
}

export default function Hero() {
  const heroRef = useRef<HTMLDivElement>(null);
  const partnersContainerRef = useRef<HTMLDivElement>(null);
  const partnersAnimationRef = useRef<number | null>(null);
  const partnersScrollPositionRef = useRef(0);
  const isPartnersPausedRef = useRef(false);
  const [partners, setPartners] = useState<Partner[]>([]);
  const [isPartnersPaused] = useState(false);

  useEffect(() => {
    isPartnersPausedRef.current = isPartnersPaused;
  }, [isPartnersPaused]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      
      const x = (clientX / innerWidth - 0.5) * 20;
      const y = (clientY / innerHeight - 0.5) * 20;
      
      heroRef.current.style.setProperty('--mouse-x', `${x}px`);
      heroRef.current.style.setProperty('--mouse-y', `${y}px`);
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const stats = [
    { icon: Zap, value: '500+', label: 'Installations' },
    { icon: Leaf, value: '50MW+', label: 'Solar Capacity' },
    { icon: TrendingUp, value: '₹50Cr+', label: 'Client Savings' },
  ];

  useEffect(() => {
    const fetchPartners = async () => {
      if (!supabase) {
        setPartners([]);
        return;
      }

      try {
        const { data, error } = await supabase.from('partners').select('*').order('created_at', { ascending: false });

        if (error) throw error;
        setPartners((data as Partner[]) || []);
      } catch (error) {
        console.error('Error fetching partners:', error);
        setPartners([]);
      }
    };

    fetchPartners();
  }, []);
  

  const validPartners = partners.filter((partner) => Boolean(partner.image_url));

  useEffect(() => {
    if (validPartners.length === 0 || !partnersContainerRef.current) return;

    const container = partnersContainerRef.current;
    const cardWidth = window.innerWidth < 640 ? 164 : 198;
    const gap = window.innerWidth < 640 ? 12 : 16;
    const singleSetWidth = (cardWidth + gap) * validPartners.length;
    const loopSeconds = 34;
    partnersScrollPositionRef.current = 0;
    container.style.transform = `translateX(-${partnersScrollPositionRef.current}px)`;

    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      if (!isPartnersPausedRef.current) {
        const deltaTime = currentTime - lastTime;
        const pixelsPerMs = singleSetWidth / (loopSeconds * 1000);
        partnersScrollPositionRef.current += deltaTime * pixelsPerMs;

        if (partnersScrollPositionRef.current >= singleSetWidth) {
          partnersScrollPositionRef.current = partnersScrollPositionRef.current % singleSetWidth;
        }

        container.style.transform = `translateX(-${partnersScrollPositionRef.current}px)`;
      }

      lastTime = currentTime;
      partnersAnimationRef.current = requestAnimationFrame(animate);
    };

    partnersAnimationRef.current = requestAnimationFrame(animate);

    return () => {
      if (partnersAnimationRef.current) {
        cancelAnimationFrame(partnersAnimationRef.current);
      }
    };
  }, [validPartners.length]);

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative min-h-[88vh] sm:min-h-screen flex items-center justify-center overflow-hidden pt-16 sm:pt-20 bg-gradient-to-br from-lime-50 via-emerald-50/50 to-white selection:bg-lime-200 font-sans select-none outline-none"    
    >
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover z-[-1] bg-slate-900" 
          style={{ transform: 'scaleX(-1)' }}
        >
          <source src="panel.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>
        
        {/* Overlays to ensure text remains readable */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-slate-900/40 to-slate-900/20" />
        <div className="absolute inset-0 bg-black/20" /> 
      </div>

      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Gradient Orbs (Warm Sun Colors) */}
        <div 
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full opacity-30 blur-3xl mix-blend-multiply"
          style={{
            background: 'radial-gradient(circle, #fbbf24 0%, #f97316 40%, transparent 70%)',
            transform: 'translate(var(--mouse-x, 0), var(--mouse-y, 0))',
            transition: 'transform 0.3s ease-out',
          }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full opacity-20 blur-3xl mix-blend-multiply"
          style={{
            background: 'radial-gradient(circle, #fde047 0%, #f59e0b 50%, transparent 70%)',
            transform: 'translate(calc(var(--mouse-x, 0) * -1), calc(var(--mouse-y, 0) * -1))',
            transition: 'transform 0.3s ease-out',
          }}
        />
        
        {/* Subtle Grid Pattern */}
        <div 
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage: `
              linear-gradient(rgba(245, 158, 11, 0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(245, 158, 11, 0.08) 1px, transparent 1px)
            `,
            backgroundSize: '50px 50px',
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto px-6 sm:px-8 lg:px-8 text-center mt-2 lg:mt-0">
        
        <div>
          {/* Main Heading */}
          <h1 className="text-4xl sm:text-6xl md:text-5xl lg:text-8xl font-black text-white mb-4 sm:mb-6 leading-[1.1] tracking-tighter drop-shadow-2xl">
            Your Future with{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-emerald-500 to-lime-400 block lg:inline mt-2 lg:mt-0 px-1">            
              Solar Energy
            </span>
          </h1>

          {/* Subtitle */}
          <p className="text-center mx-auto max-w-xs sm:max-w-xl md:max-w-xl px-2 sm:px-0 mb-5 sm:mb-7 text-base sm:text-lg md:text-xl font-medium text-slate-100 leading-relaxed drop-shadow-[0_2px_8px_rgba(0,0,0,0.8)]">
            Transform your energy consumption with our cutting-edge solar installations. 
            Save money, reduce your carbon footprint, and join 
            <span className="text-emerald-400 font-bold"> India&apos;s green revolution.</span>
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-row items-center justify-center gap-2.5 sm:gap-3 mb-6 sm:mb-8 px-6 sm:px-0 pb-5">
            <Link to="/projects" className="w-full max-w-xs sm:max-w-none sm:w-auto">
              <Button 
                size="default" 
                className="w-full sm:w-auto bg-gradient-to-r from-emerald-500 to-lime-500 text-white hover:from-emerald-600 hover:to-lime-600 rounded-full px-6 sm:px-8 py-2.5 sm:py-5 text-sm sm:text-base font-bold group shadow-lg shadow-emerald-500/25 border-0 transition-all hover:-translate-y-0.5"
              >
                Explore Projects
                <ArrowRight className="ml-2 w-3 h-4 sm:w-5 sm:h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to="/calculator" className="w-full max-w-xs sm:max-w-none sm:w-auto">
              <Button 
                size="default" 
                variant="outline"
                className="w-full sm:w-auto bg-white/15 backdrop-blur-md border-white/40 text-white hover:bg-white/25 hover:text-white hover:border-white/60 rounded-full px-6 sm:px-8 py-2.5 sm:py-5 text-sm sm:text-base font-bold shadow-sm shadow-black/20 transition-all"
              >
                Calculate Savings
              </Button>
            </Link>
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-4 max-w-md sm:max-w-3xl mx-auto px-3 sm:px-0 pt-5 mt-15">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div 
                key={index} 
                className="w-[46%] min-w-[140px] max-w-[170px] sm:w-[31%] sm:min-w-[170px] sm:max-w-[220px] text-center p-3 sm:p-4 rounded-[1.5rem] sm:rounded-[2rem] bg-slate-950/40 backdrop-blur-xl border border-white/10 shadow-2xl shadow-black/20 transition-all duration-300 hover:-translate-y-2 hover:bg-slate-900/60 hover:border-emerald-500/50 group"
              >
                {/* Icon Container with your brand colors */}
                <div className="w-10 h-10 sm:w-12 sm:h-12 mx-auto rounded-2xl bg-gradient-to-br from-emerald-500/20 to-lime-500/20 flex items-center justify-center mb-2.5 shadow-inner group-hover:scale-110 transition-transform">
                  <Icon className="w-5 h-5 sm:w-6 sm:h-6 text-emerald-400" />
                </div>

                {/* Value Text - Now uses the AnimatedCounter! */}
                <div className="text-xl sm:text-2xl font-extrabold text-white mb-1 tracking-tight">
                  <AnimatedCounter value={stat.value} duration={2500} />
                </div>

                {/* Label Text - Changed to Slate-400 */}
                <div className="text-[11px] sm:text-xs font-bold text-slate-400 uppercase tracking-widest">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
    
  );
}