import { useState } from "react";
import { Link } from "react-router-dom"; // Imported Link for navigation
// Your image import
import pm from '../sections/public/PM.jpeg'; 

type Blog = {
  id: number;
  title: string;
  description: string;
  image: string;
  category: string;
  date: string;
  link: string;
};

const blogs: Blog[] = [
  {
    id: 1,
    title: "PM Surya Ghar: Muft Bijli Yojana - Claim ₹78,000 Subsidy",
    description: "Step-by-step 2026 guide to register on the National Portal and claim the maximum residential rooftop solar subsidy.",
    image: pm, 
    category: "Subsidy",
    date: "April 2026",
    link: "https://pmsuryaghar.gov.in/",
  },
  {
    id: 2,
    title: "Choosing System Capacity: 1kW, 2kW, or 3kW?",
    description: "Consume 150-300 units a month? Learn how to calculate your required capacity to achieve a zero electricity bill.",
    image: "https://images.unsplash.com/photo-1592833159155-c62df1b65634?q=80&w=800&auto=format&fit=crop",
    category: "Installation",
    date: "April 2026",
    link: "https://mnre.gov.in/",
  },
  {
    id: 3,
    title: "Low-Interest Solar Loans for PM Surya Ghar",
    description: "Explore collateral-free loans (around 6% to 8% interest) tailored for homeowners to cover the remaining costs post-subsidy.",
    image: "https://images.unsplash.com/photo-1613564834233-14c194b3c965?q=80&w=800&auto=format&fit=crop",
    category: "Finance",
    date: "March 2026",
    link: "https://www.myscheme.gov.in/schemes/pmsgmb",
  },
  {
    id: 4,
    title: "DCR Panels: Unlocking Central Financial Assistance",
    description: "Why you must strictly use Domestic Content Requirement (DCR) certified solar panels to qualify for the government payout.",
    image: "https://images.unsplash.com/photo-1521618755572-156ae0cdd74d?q=80&w=800&auto=format&fit=crop",
    category: "Hardware",
    date: "March 2026",
    link: "https://pmsuryaghar.gov.in/",
  },
  {
    id: 5,
    title: "PM-KUSUM 2.0: Solar Irrigation for Farmers",
    description: "A deep dive into the upcoming expansion of the PM-KUSUM scheme aiming to revolutionize solar pumps and rural grids.",
    image: "https://images.unsplash.com/photo-1466611653911-95081537e5b7?q=80&w=800&auto=format&fit=crop",
    category: "Agriculture",
    date: "February 2026",
    link: "https://pmkusum.mnre.gov.in/",
  },
  {
    id: 6,
    title: "Understanding Net Metering & the 'Give It Up' Option",
    description: "How to sell excess electricity to the grid, and a look at the new 2026 MNRE rules for non-DCR consumers.",
    image: "https://images.unsplash.com/photo-1497440001374-f26997328c1b?q=80&w=800&auto=format&fit=crop",
    category: "Policy",
    date: "February 2026",
    link: "https://mnre.gov.in/",
  },
];

const BlogPage = () => {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredBlogs = activeCategory === "All" 
    ? blogs 
    : blogs.filter(blog => blog.category === activeCategory);

  return (
    <div className="bg-[#041d14] min-h-screen text-slate-500 px-6 py-10 md:py-16 selection:bg-emerald-500/30 font-sans">
      
      {/* --- BACK NAVIGATION BUTTON --- */}
      <div className="max-w-7xl mx-auto mb-8">
        <Link 
          to="/" 
          className="group inline-flex items-center gap-2 text-emerald-400 hover:text-emerald-300 transition-all duration-300 font-medium text-sm px-5 py-2.5 rounded-full bg-emerald-500/10 border border-emerald-500/20 hover:bg-emerald-500/20 hover:border-emerald-500/40 w-max"
        >
          <svg 
            className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform duration-300" 
            fill="none" 
            stroke="currentColor" 
            viewBox="0 0 24 24" 
            xmlns="http://www.w3.org/2000/svg"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to Home
        </Link>
      </div>

      {/* Featured Banner for PM Surya Ghar */}
      <div className="max-w-7xl mx-auto mb-16 bg-gradient-to-r from-emerald-900 to-[#041d14] border border-emerald-500/30 rounded-3xl p-8 md:p-12 shadow-2xl shadow-emerald-900/20 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="max-w-2xl">
          <span className="bg-emerald-500 text-[#041d14] px-3 py-1 rounded-full text-xs font-bold tracking-widest uppercase mb-4 inline-block">
            Official Scheme 2026
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-4 text-white">
            PM Surya Ghar: Muft Bijli Yojana
          </h2>
          <p className="text-emerald-100/80 text-lg mb-6">
            Get up to 360 units of free electricity every month. The Central Government is providing direct subsidies up to <strong className="text-emerald-400">₹78,000</strong> for installing rooftop solar panels in residential homes.
          </p>
          <a 
            href="https://pmsuryaghar.gov.in/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-[#041d14] font-bold px-8 py-3 rounded-full transition-all duration-300 transform hover:-translate-y-1"
          >
            Apply on National Portal →
          </a>
        </div>
        <div className="hidden md:block w-1/3">
          <div className="aspect-square rounded-full border-4 border-emerald-500/20 bg-emerald-900/40 flex items-center justify-center p-8">
             <div className="text-center">
               <div className="text-5xl font-black text-emerald-400 mb-2">₹78k</div>
               <div className="text-sm text-emerald-100/60 uppercase tracking-widest font-semibold">Max Subsidy</div>
             </div>
          </div>
        </div>
      </div>

      {/* Header */}
      <div className="max-w-7xl mx-auto mb-10 text-center">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-emerald-100 to-green-400 bg-clip-text text-transparent">
          Solar Knowledge Hub
        </h1>
        <p className="text-emerald-100/60 max-w-2xl mx-auto text-lg">
          Master the transition to renewable energy. Explore guides on installation, capacity calculations, and government policies.
        </p>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap justify-center gap-3 mb-12">
        {["All", "Subsidy", "Installation", "Finance", "Hardware", "Policy", "Agriculture"].map(
          (cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-6 py-2 rounded-full border transition-all duration-300 ${
                activeCategory === cat 
                  ? "bg-emerald-600 border-emerald-500 text-white shadow-lg shadow-emerald-900/20" 
                  : "border-white/10 bg-white/5 text-emerald-100/70 hover:border-emerald-500/50 hover:text-emerald-400"
              }`}
            >
              {cat}
            </button>
          )
        )}
      </div>

      {/* Blog Grid */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-10">
        {filteredBlogs.map((blog) => (
          <div
            key={blog.id}
            className="group rounded-3xl overflow-hidden bg-[#0a2a1e]/60 backdrop-blur-sm border border-emerald-900/30 hover:border-emerald-500/40 transition-all duration-500 hover:-translate-y-2 shadow-2xl shadow-black/20 flex flex-col"
          >
            {/* Image Container */}
            <div className="relative overflow-hidden aspect-[16/10]">
              <div className="absolute inset-0 bg-emerald-900/20 group-hover:bg-transparent transition-colors duration-500 z-10" />
              <img
                src={blog.image}
                alt={blog.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
            </div>

            {/* Content */}
            <div className="p-7 flex flex-col flex-grow">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 text-[10px] uppercase tracking-wider font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded">
                  {blog.category}
                </span>
                <span className="text-xs text-emerald-100/40 font-medium">
                  {blog.date}
                </span>
              </div>

              <h2 className="text-2xl font-bold mb-3 leading-tight group-hover:text-emerald-300 transition-colors">
                {blog.title}
              </h2>

              <p className="text-emerald-100/60 text-sm mb-6 leading-relaxed flex-grow">
                {blog.description}
              </p>

              <a 
                href={blog.link}
                target="_blank"
                rel="noopener noreferrer"
                className="group/btn inline-flex items-center gap-2 text-emerald-400 font-semibold text-sm hover:text-emerald-300 transition-all mt-auto w-max"
              >
                Official Details
                <span className="group-hover/btn:translate-x-1 transition-transform">→</span>
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BlogPage;