import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Calculator, MapPin, Home, Lock, ArrowUpRight } from 'lucide-react';
import { Button } from '../../components/ui/button';

const navLinks = [
  { href: '/home', label: 'Home', icon: Home },
  { href: '/projects', label: 'Projects', icon: MapPin },
  { href: '/calculator', label: 'Calculator', icon: Calculator },
  { href: '/services', label: 'Services', icon: Home },
  { href: '/admin/login', label: 'Admin', icon: Lock },
];

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href.includes('#')) {
      const [path, hash] = href.split('#');
      const expectedPath = path || '/';
      return location.pathname === expectedPath && location.hash === `#${hash}`;
    }
    if (href === '/') {
      return location.pathname === '/';
    }
    return location.pathname.startsWith(href);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/80 backdrop-blur-xl border-b border-white/20 shadow-lg shadow-black/5'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          
          {/* Logo Section */}
          <Link to="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-white border border-emerald-100 flex items-center justify-center shadow-sm group-hover:shadow-emerald-500/20 transition-all overflow-hidden">
              <img
                src="/solar_logo.jpeg"
                alt="Ever Green Solar Systems logo"
                className="w-full h-full object-contain p-1"
                loading="eager"
              />
            </div>
            <div className="flex flex-col">
              <span className={`text-sm sm:text-lg font-black tracking-tight leading-none ${isScrolled ? 'text-emerald-700' : 'text-emerald-600 sm:text-white'}`}>
                EVER GREEN <span className="text-lime-500">SOLAR SYSTEMS</span>
              </span>

              <span className="hidden sm:block text-[12px] font-bold uppercase tracking-[0.2em] ">
  <span className="text-orange-500">In</span>
  <span className="text-white ">di</span>
  <span className="text-green-600">a</span>
</span>
     </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center bg-white/5 border border-white/10 backdrop-blur-md rounded-full px-1.5 py-1.5 shadow-inner">
            {navLinks.map((link) => {
              const Icon = link.icon;
              const active = isActive(link.href);
              const isAdmin = link.label === 'Admin';
              
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                    active
                      ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/30'
                      : isScrolled 
                        ? 'text-slate-600 hover:text-emerald-500 hover:bg-emerald-50' 
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {link.label}
                  {isAdmin && <ArrowUpRight className="w-3 h-3 opacity-70" />}
                </Link>
              );
            })}
          </nav>

          {/* Right Action Section */}
          <div className="flex items-center gap-4">
            <div className="hidden lg:block">
              <Link to="/contact">
                <Button className="bg-gradient-to-r from-emerald-500 to-lime-500 text-white hover:from-emerald-600 hover:to-lime-600 rounded-full px-7 font-bold shadow-lg shadow-emerald-500/25 border-0 transition-all hover:-translate-y-0.5 active:scale-95">
                  Enquiry Us
                </Button>
              </Link>
            </div>

            {/* Mobile Toggle */}
            <button
              className={`lg:hidden p-2 rounded-xl transition-colors ${
                isScrolled ? 'text-slate-600 hover:bg-emerald-50' : 'text-white hover:bg-white/10'
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden absolute top-full left-0 right-0 bg-slate-900/98 backdrop-blur-2xl border-t border-white/5 shadow-2xl transition-all duration-300 origin-top ${
          isMobileMenuOpen
            ? 'opacity-100 visible scale-y-100'
            : 'opacity-0 invisible scale-y-95'
        }`}
      >
        <nav className="flex flex-col p-4 space-y-1.5">
          {navLinks.map((link) => {
            const Icon = link.icon;
            const active = isActive(link.href);
            return (
              <Link
                key={link.href}
                to={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={`flex items-center gap-4 px-4 py-4 rounded-2xl text-base font-bold transition-all ${
                  active
                    ? 'bg-emerald-500/20 text-emerald-400'
                    : 'text-white/80 hover:text-emerald-400 hover:bg-white/5'
                }`}
              >
                <div className={`p-2 rounded-lg ${active ? 'bg-emerald-500/20' : 'bg-white/5'}`}>
                  <Icon className="w-5 h-5" />
                </div>
                {link.label}
              </Link>
            );
          })}
          
          <div className="mt-4 pt-4 border-t border-white/10">
            <Link to="/contact" onClick={() => setIsMobileMenuOpen(false)}>
              <Button className="w-full bg-gradient-to-r from-emerald-500 to-lime-500 text-white hover:from-emerald-600 hover:to-lime-600 rounded-2xl py-7 font-bold shadow-xl shadow-emerald-500/20 border-0 text-lg">
                Enquiry Us
              </Button>
            </Link>
          </div>
        </nav>
      </div>
    </header>
  );
}