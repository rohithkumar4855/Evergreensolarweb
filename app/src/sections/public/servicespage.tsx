import { useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { ArrowRight, Home, Building2, Factory, Wrench } from 'lucide-react';
import Header from '../../sections/public/Header';
import Footer from '../../sections/public/Footer';
import { Button } from '../../components/ui/button';
import { useSEO } from '../../hooks/useSEO';

const services = [
  {
    id: 'residential',
    title: 'Residential Solar',
    icon: Home,
    description: 'Transform your home into a clean energy powerhouse. We design and install custom rooftop solar systems that drastically reduce your electricity bills and increase your property value.',
    features: ['Custom Roof Design', 'Net-Metering Support', 'Battery Backup Options', '25-Year Warranty'],
    image: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'commercial',
    title: 'Commercial Solar',
    icon: Building2,
    description: 'Empower your business with renewable energy. Our commercial solar installations help companies cut operational costs, claim tax benefits, and meet their corporate sustainability goals.',
    features: ['High-Yield Commercial Panels', 'Tax Depreciation Benefits', 'Zero-Downtime Installation', 'Energy Monitoring Dashboard'],
    image: 'https://images.unsplash.com/photo-1592833159155-c62df1b65634?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'industrial',
    title: 'Industrial Solutions',
    icon: Factory,
    description: 'Massive scale requires massive expertise. We provide end-to-end solar solutions for factories, warehouses, and large-scale manufacturing units with high energy consumption.',
    features: ['Megawatt Scale Projects', 'High-Tension Line Integration', 'Heavy-Duty Mounting Structures', 'Dedicated Project Managers'],
    image: 'https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?auto=format&fit=crop&q=80&w=1000'
  },
  {
    id: 'maintenance',
    title: 'Solar Maintenance (O&M)',
    icon: Wrench,
    description: 'Protect your investment and ensure maximum power generation. Our Operations & Maintenance team provides regular cleaning, technical inspections, and rapid repairs.',
    features: ['Routine Panel Cleaning', 'Inverter Health Checks', 'Thermal Imaging Inspections', '24/7 Remote Monitoring'],
    image: 'https://images.unsplash.com/photo-1613665813446-82a78c468a1d?auto=format&fit=crop&q=80&w=1000'
  }
];

export default function ServicesPage() {
  const { hash } = useLocation();

  useSEO({
    title: 'Our Solar Services | Ever Green Solar Systems',
    description: 'Explore our comprehensive solar solutions including residential, commercial, industrial installations, and ongoing maintenance services.',
    path: '/services',
  });

  // Smooth scroll to the specific service if linked from the footer
  useEffect(() => {
    if (hash) {
      const element = document.getElementById(hash.replace('#', ''));
      if (element) {
        setTimeout(() => {
          element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 100);
      }
    }
  }, [hash]);

  return (
    // Your requested dark gradient background
    <div className="min-h-screen bg-[#062c24] relative overflow-hidden text-slate-200">
      
      {/* Your requested Neon green pulsing glows */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-emerald-500/20 blur-[120px] rounded-full animate-pulse duration-1000 pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-lime-400/15 blur-[120px] rounded-full animate-pulse duration-1000 delay-700 pointer-events-none" />

      <Header />

      <main className="pt-32 pb-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          {/* Page Header */}
          <div className="text-center mb-20 animate-in fade-in slide-in-from-bottom-8 duration-700">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight">
              Powering Every <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400">Scale of Ambition</span>
            </h1>
            <p className="text-lg text-slate-300 font-medium max-w-2xl mx-auto leading-relaxed">
              From individual homes to massive industrial complexes, we provide tailored, end-to-end solar solutions that maximize efficiency and savings.
            </p>
          </div>

          {/* Services List */}
          <div className="space-y-24">
            {services.map((service, index) => {
              const Icon = service.icon;
              const isEven = index % 2 === 0;

              return (
                <div 
                  key={service.id} 
                  id={service.id}
                  className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center scroll-mt-32 group`}
                >
                  {/* Image Side */}
                  <div className="w-full lg:w-1/2 relative">
                    <div className="absolute inset-0 bg-emerald-500/20 rounded-[2.5rem] transform group-hover:scale-105 group-hover:-rotate-2 transition-all duration-500" />
                    <div className="relative h-[400px] sm:h-[500px] rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/10">
                      <div className="absolute inset-0 bg-slate-900/40 group-hover:bg-transparent transition-colors duration-500 z-10" />
                      <img 
                        src={service.image} 
                        alt={service.title}
                        className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                      />
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className="w-full lg:w-1/2 space-y-6 lg:px-8 animate-in fade-in duration-700">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-500/10 flex items-center justify-center border border-emerald-500/20 text-emerald-400 shadow-sm">
                      <Icon className="w-8 h-8" />
                    </div>
                    
                    <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
                      {service.title}
                    </h2>
                    
                    <p className="text-lg text-slate-200 leading-relaxed">
                      {service.description}
                    </p>

                    <ul className="grid sm:grid-cols-2 gap-4 py-6">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-3 font-bold text-slate-200">
                          <span className="flex-shrink-0 w-6 h-6 rounded-full bg-lime-500/20 flex items-center justify-center text-lime-400">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                            </svg>
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>

                    <Link to="/contact">
                      <Button className="bg-gradient-to-r from-emerald-500 to-lime-500 text-white hover:from-emerald-600 hover:to-lime-600 px-8 py-6 rounded-xl font-bold shadow-lg shadow-emerald-500/25 transition-transform hover:-translate-y-1 border-0">
                        Get a Free Quote
                        <ArrowRight className="w-5 h-5 ml-2" />
                      </Button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </main>

      <Footer />
    </div>
  );
}