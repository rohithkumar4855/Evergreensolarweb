import { useEffect, useRef, useState } from 'react';
import { supabase } from '../lib/supabase';

interface Partner {
  id: string;
  image_url: string;
  created_at: string;
}

export default function PartnersStrip() {
  const partnersContainerRef = useRef<HTMLDivElement>(null);
  const partnersAnimationRef = useRef<number | null>(null);
  const partnersScrollPositionRef = useRef(0);
  const isPartnersPausedRef = useRef(false);
  
  const [partners, setPartners] = useState<Partner[]>([]);
  const [isPartnersPaused, setIsPartnersPaused] = useState(false);
  const [partnerRepeatCount, setPartnerRepeatCount] = useState(3);

  useEffect(() => {
    isPartnersPausedRef.current = isPartnersPaused;
  }, [isPartnersPaused]);

  // Fetch partners
  useEffect(() => {
    const fetchPartners = async () => {
      if (!supabase) return;
      try {
        const { data, error } = await supabase.from('partners').select('*').order('created_at', { ascending: false });

        if (error) throw error;
        setPartners((data as Partner[]) || []);
      } catch (error) {
        console.error('Error fetching partners:', error);
      }
    };
    fetchPartners();
  }, []);

  const validPartners = partners.filter((p) => Boolean(p.image_url));
  const duplicatedPartners = Array.from({ length: partnerRepeatCount }, () => validPartners).flat();

  // Repeat count calc
  useEffect(() => {
    if (validPartners.length === 0) {
      setPartnerRepeatCount(3);
      return;
    }

    const updateRepeatCount = () => {
      const cardWidth = window.innerWidth < 640 ? 164 : 198;
      const gap = window.innerWidth < 640 ? 16 : 24; 
      const singleSetWidth = (cardWidth + gap) * validPartners.length;

      const neededSets = Math.ceil((window.innerWidth * 2) / singleSetWidth) + 1;
      setPartnerRepeatCount(Math.max(3, neededSets));
    };

    updateRepeatCount();
    window.addEventListener('resize', updateRepeatCount);
    return () => window.removeEventListener('resize', updateRepeatCount);
  }, [validPartners.length]);

  // Animation
  useEffect(() => {
    if (validPartners.length === 0 || !partnersContainerRef.current) return;

    const container = partnersContainerRef.current;
    const cardWidth = window.innerWidth < 640 ? 164 : 198;
    const gap = window.innerWidth < 640 ? 16 : 24;
    const singleSetWidth = (cardWidth + gap) * validPartners.length;

    const loopSeconds = 34;

    partnersScrollPositionRef.current = 0;
    container.style.transform = `translateX(0px)`;

    let lastTime = performance.now();

    const animate = (currentTime: number) => {
      if (!isPartnersPausedRef.current) {
        const deltaTime = currentTime - lastTime;
        const pixelsPerMs = singleSetWidth / (loopSeconds * 1000);

        partnersScrollPositionRef.current += deltaTime * pixelsPerMs;

        if (partnersScrollPositionRef.current >= singleSetWidth) {
          partnersScrollPositionRef.current =
            partnersScrollPositionRef.current % singleSetWidth;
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

  if (validPartners.length === 0) return null;

  return (
    <section className="bg-[#062c24] py-16 w-full overflow-hidden">
      
      {/* FULL WIDTH CONTAINER (no max-width restriction) */}
      <div className="w-full relative">

        {/* Fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-20  to-transparent z-10 pointer-events-none " />
        <div className="absolute right-0 top-0 bottom-0 w-20  z-10 pointer-events-none" />

        <p className="text-slate-100 text-2xl font-bold uppercase tracking-widest  mb-6 pt-0 text-center">
          OUR PROJECTS
        </p>

        <div 
          ref={partnersContainerRef}
          className="flex items-center gap-4 sm:gap-8 will-change-transform px-4 "
          onMouseEnter={() => setIsPartnersPaused(true)}
          onMouseLeave={() => setIsPartnersPaused(false)}
        >
          {duplicatedPartners.map((partner, index) => (
            <div 
              key={`${partner.id}-${index}`}
              className="group flex-shrink-0 w-[164px] sm:w-[198px] h-20 sm:h-24 
flex items-center justify-center p-4 
transition-all duration-300 
hover:-translate-y-1"
            >
              <img 
                src={partner.image_url} 
                alt="Partner Logo" 
                className="max-w-full max-h-full object-contain transition-all duration-300"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}