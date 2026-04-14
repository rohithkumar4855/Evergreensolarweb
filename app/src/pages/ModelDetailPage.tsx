import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Header from '../sections/public/Header';
import Footer from '../sections/public/Footer';
import { Button } from '../components/ui/button';

// Database of content for all 3 models
const modelDetails = {
  'capex': {
    title: 'Solar CAPEX Model',
    subtitle: 'Maximum Long-Term Savings & Ownership',
    description: 'Under the Capital Expenditure (CAPEX) model, the consumer purchases the solar system upfront. You own the asset, meaning you keep 100% of the energy savings and enjoy significant tax benefits through accelerated depreciation.',
    benefits: [
      '100% Ownership of the solar asset from day one',
      'Claim up to 40% Accelerated Depreciation in the first year (India)',
      'Highest return on investment (ROI) over the 25-year lifespan',
      'Payback period usually achieved within 3 to 5 years',
      'Completely eliminates that portion of your grid electricity bill'
    ]
  },
  'opex': {
    title: 'Solar OPEX (RESCO) Model',
    subtitle: 'Zero Investment, Instant Savings',
    description: 'Under the Operational Expenditure (OPEX) or RESCO model, you pay absolutely nothing upfront. We install, own, and operate the solar plant on your roof. You simply sign a Power Purchase Agreement (PPA) to buy the generated power at a rate much cheaper than grid electricity.',
    benefits: [
      'Zero upfront capital investment required',
      'No operation or maintenance responsibilities',
      'Immediate reduction in monthly electricity bills',
      'Fixed or predictable energy tariffs for 15-25 years',
      'Option to purchase the system at a depreciated cost later'
    ]
  },
  'utility-scale': {
    title: 'Utility Scale / Open Access',
    subtitle: 'Massive Power Procurement off-site',
    description: 'If your facility requires massive amounts of power but lacks the necessary roof or ground space, Open Access is the answer. We build a large-scale solar farm off-site and wheel the power to your factory through the existing state grid infrastructure.',
    benefits: [
      'Ideal for heavy industries (Steel, Cement, Manufacturing)',
      'Overcomes on-site space constraints',
      'Procure multi-megawatt scale clean energy',
      'Meets aggressive corporate sustainability and ESG goals',
      'Protection against rising state grid tariffs'
    ]
  }
};

export default function ModelDetailPage() {
  const { modelType } = useParams(); // Gets 'capex', 'opex', or 'utility-scale' from the URL
  const content = modelDetails[modelType as keyof typeof modelDetails];

  // Fallback if they type a wrong URL
  if (!content) return <div className="min-h-screen flex items-center justify-center text-white">Model not found</div>;

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-950 via-slate-900 to-green-950 text-slate-200">
      <Header />
      
      <main className="pt-32 pb-24 max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        <Link to="/services" className="inline-flex items-center text-emerald-400 hover:text-emerald-300 font-bold mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Services
        </Link>

        <h1 className="text-4xl sm:text-6xl font-extrabold text-white mb-4">
          {content.title}
        </h1>
        <p className="text-xl text-emerald-400 font-semibold mb-8">
          {content.subtitle}
        </p>

        <div className="bg-slate-900/50 backdrop-blur-md rounded-3xl p-8 sm:p-12 border border-white/10 mb-12">
          <p className="text-lg text-slate-500 leading-relaxed mb-8">
            {content.description}
          </p>

          <h3 className="text-2xl font-bold text-white mb-6">Key Benefits</h3>
          <ul className="space-y-4">
            {content.benefits.map((benefit, i) => (
              <li key={i} className="flex items-start">
                <CheckCircle2 className="w-6 h-6 text-lime-400 mr-4 flex-shrink-0 mt-0.5" />
                <span className="text-slate-500 text-lg">{benefit}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="text-center">
          <Link to="/contact">
            <Button className="bg-gradient-to-r from-emerald-500 to-lime-500 text-white px-8 py-6 rounded-xl font-bold text-lg shadow-lg hover:-translate-y-1 transition-all border-0">
              Get a Customized Quote
            </Button>
          </Link>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}