import { Link } from 'react-router-dom';
import { ArrowRight, Landmark, Handshake, SunMedium } from 'lucide-react';

const models = [
  {
    id: 'capex',
    title: 'Solar CAPEX Model',
    icon: Landmark,
    description: 'You own the system outright. Make a one-time upfront investment, claim high tax depreciation benefits, and enjoy free electricity for 25+ years.',
    href: '/models/capex',
    badge: 'Highest Savings'
  },
  {
    id: 'opex',
    title: 'Solar OPEX Model',
    icon: Handshake,
    description: 'Zero upfront investment. We install and maintain the solar plant; you simply pay for the power generated at a tariff significantly lower than the grid.',
    href: '/models/opex',
    badge: 'Zero Investment'
  },
  {
    id: 'utility',
    title: 'Utility / Open Access',
    icon: SunMedium,
    description: 'Procure solar power from our off-site solar farms using the existing grid. The perfect solution for heavy industries that lack adequate roof space.',
    href: '/models/utility-scale',
    badge: 'Massive Scale'
  }
];

export default function BusinessModels() {
  return (
    <section className="relative py-24 sm:py-32 overflow-hidden bg-[#062c24]">
      
      {/* Background glows */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-emerald-500/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-lime-500/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-6xl font-black text-white tracking-tighter mb-6">
            Flexible <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-lime-500">Financial Models</span>
          </h2>
          <p className="text-lg text-emerald-50/70 font-medium max-w-2xl mx-auto leading-relaxed">
            Choose the investment structure that perfectly aligns with your company's financial goals and energy requirements.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {models.map((model) => {
            const Icon = model.icon;
            return (
              <Link 
                key={model.id} 
                to={model.href}
                // CHANGED: Background to white, added soft shadows and a subtle border ring
                className="group relative flex flex-col p-8 rounded-[2rem] bg-white transition-all duration-500 hover:-translate-y-2 overflow-hidden shadow-xl hover:shadow-2xl ring-1 ring-black/5"
              >
                {/* Optional: Subtle hover gradient inside the white card */}
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-emerald-50/0 via-transparent to-emerald-50/0 group-hover:from-emerald-50/50 group-hover:to-lime-50/50 transition-colors duration-500 pointer-events-none" />
                
                <div className="flex justify-between items-start mb-6 relative z-10">
                  {/* CHANGED: Icon box to light green for contrast against white */}
                  <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform duration-500">
                    <Icon className="w-7 h-7" />
                  </div>
                  {/* CHANGED: Badge to light gray/slate for contrast */}
                  <span className="bg-slate-50 border border-slate-200 text-slate-600 text-xs font-bold px-3 py-1.5 rounded-full shadow-sm">
                    {model.badge}
                  </span>
                </div>

                {/* CHANGED: Title text to very dark slate */}
                <h3 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-emerald-500 to-lime-500 mb-3 relative z-10">
                  {model.title}
                </h3>
                
                {/* CHANGED: Description text to medium slate */}
                <p className="text-slate-600 text-sm-9 leading-relaxed mb-8 flex-grow relative z-10 font-medium">
                  {model.description}
                </p>

                {/* CHANGED: Link text to bold emerald */}
                <div className="flex items-center text-emerald-600 font-extrabold text-sm relative z-10 group-hover:text-emerald-700 transition-colors">
                  Explore Full Details
                  <ArrowRight className="w-4 h-4 ml-2 transform group-hover:translate-x-2 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
      
    </section>
  );
}