import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react';
import { useData } from '../../contexts/DataContext';

const footerLinks = {
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Our Projects', href: '/projects' },
    { label: 'Calculator', href: '/calculator' },
    { label: 'Contact', href: '/contact' },
  ],
  services: [
    { label: 'Residential Solar', href: '/services#residential' },
    { label: 'Commercial Solar', href: '/services#commercial' },
    { label: 'Industrial Solutions', href: '/services#industrial' },
    { label: 'Maintenance', href: '/services#maintenance' },
  ],
  resources: [
    { label: 'Solar Guide', href: '/calculator' },
    { label: 'FAQs', href: '/contact' },
    { label: 'Case Studies', href: '/projects' },
  ],
};
// Official Red YouTube Logo
const YoutubeBrandIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path fillRule="evenodd" clipRule="evenodd" d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .501 6.186C0 8.07 0 12 0 12s0 3.93.501 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.377.505 9.377.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814z" fill="#FF0000"/>
    <path d="M9.545 15.568V8.432L15.818 12l-6.273 3.568z" fill="#FFFFFF"/>
  </svg>
);

// Official Gradient Instagram Logo
const InstagramBrandIcon = ({ className }: { className?: string }) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="1.5" y="1.5" width="21" height="21" rx="5" fill="url(#ig-grad)"/>
    <path d="M12 16.5c-2.485 0-4.5-2.015-4.5-4.5s2.015-4.5 4.5-4.5 4.5 2.015 4.5 4.5-2.015 4.5-4.5 4.5zm0-7.2c-1.491 0-2.7 1.209-2.7 2.7s1.209 2.7 2.7 2.7 2.7-1.209 2.7-2.7-1.209-2.7-2.7-2.7z" fill="#FFFFFF"/>
    <circle cx="17.5" cy="6.5" r="1.2" fill="#FFFFFF"/>
    <path d="M17 4H7c-1.657 0-3 1.343-3 3v10c0 1.657 1.343 3 3 3h10c1.657 0 3-1.343 3-3V7c0-1.657-1.343-3-3-3zm1.5 10c0 2.485-2.015 4.5-4.5 4.5H7c-2.485 0-4.5-2.015-4.5-4.5V7c0-2.485 2.015-4.5 4.5-4.5h7c2.485 0 4.5 2.015 4.5 4.5v7z" fill="#FFFFFF"/>
    <defs>
      <linearGradient id="ig-grad" x1="1.5" y1="22.5" x2="22.5" y2="1.5" gradientUnits="userSpaceOnUse">
        <stop stopColor="#f09433"/>
        <stop offset="0.25" stopColor="#e6683c"/>
        <stop offset="0.5" stopColor="#dc2743"/>
        <stop offset="0.75" stopColor="#cc2366"/>
        <stop offset="1" stopColor="#bc1888"/>
      </linearGradient>
    </defs>
  </svg>
);

const socialLinks = [
 { 
    icon: YoutubeBrandIcon, 
    href: 'https://www.youtube.com/watch?v=QfCPazUVw8s',  target: '_blank',
    label: 'Youtube' 
  },
  { 
    icon: InstagramBrandIcon, 
    href: 'https://www.instagram.com/p/DMmLvtTT9If/?igsh=MXJlN2loZDliOTM1ag%3D%3D', 
    label: 'Instagram' 
  },
];

export default function Footer() {
  const { settings } = useData();

  return (
    <footer className="bg-[#062c24] border-t border-white/5">
      {/* Top Banner: Conversion Bar */}
      <div className="border-b border-white/5 bg-emerald-500/[0.02]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <p className="text-sm font-medium text-slate-100">
            Ready to reduce your energy costs with premium solar infrastructure?
          </p>
          <Link to="/contact" className="inline-flex items-center gap-2 text-emerald-400 hover:text-white font-black text-xs uppercase tracking-widest transition-all group">
            Talk to our team
            <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </Link>
        </div>
      </div>

      {/* Main Footer Body */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12">
          
          {/* Brand Column (4 Cols) */}
          <div className="lg:col-span-4">
            <Link to="/" className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center p-1.5 shadow-xl shadow-emerald-500/10">
                <img
                  src="/solar_logo.jpeg"
                  alt="Logo"
                  className="w-full h-full object-contain"
                  loading="lazy"
                />
              </div>
              <div>
                <span className="text-2xl font-black  text-emerald-500 tracking-tighter block leading-none mb-1">
                  {settings?.org_name || 'Ever Green Solar Systems'}
                </span>
                <span className="block text-[10px] font-black uppercase tracking-[0.3em] text-emerald-500/60">Global Systems</span>
              </div>
            </Link>
            
            <p className="text-slate-300 text-sm-8  font-medium leading-relaxed mb-8 max-w-sm">
              At Evergreen Solar Systems Powering a Sustainable Tomorrow
Evergreen Solar Systems delivers reliable, innovative solar energy to efficiently power your home or business. Choose a brighter, greener future.            </p>

            {/* Contact Info */}
            <div className="space-y-4 ">
              {settings?.contact_email && (
                <a href={`mailto:${settings.contact_email}`} className="flex items-center gap-3 text-slate-200 hover:text-emerald-400 text-sm-8 font-bold transition-colors">
                  <Mail className="w-4 h-4" />
                  {settings.contact_email}
                </a>
              )}
              {settings?.contact_phone && (
                <a href={`tel:${settings.contact_phone}`} className="flex items-center gap-3 text-slate-200 hover:text-emerald-400 text-sm-8 font-bold transition-colors">
                  <Phone className="w-4 h-4" />
                  {settings.contact_phone}
                </a>
              )}
             {settings?.org_address && (
  <a
    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(settings.org_address)}`}
    target="_blank"
    rel="noopener noreferrer"
    className="flex items-start gap-3 text-slate-200 hover:text-emerald-400 transition-colors"
  >
    <MapPin className="w-4 h-4 mt-0.5 shrink-0" />
    <span className="text-sm font-medium leading-relaxed underline-offset-2 hover:underline">
      {settings.org_address}
    </span>
  </a>
)}
            </div>
          </div>

          {/* Links Grid (8 Cols) */}
          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-4 gap-8">
            {/* Company Column */}
            <div>
              <h3 className="text-white text-[11px] font-black uppercase tracking-[0.2em] mb-6">Company</h3>
              <ul className="space-y-4">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="text-slate-200 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services Column */}
            <div>
              <h3 className="text-white text-[11px] font-black uppercase tracking-[0.2em] mb-6">Services</h3>
              <ul className="space-y-4">
                {footerLinks.services.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="text-slate-200 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Resources Column */}
            <div>
              <h3 className="text-white text-[11px] font-black uppercase tracking-[0.2em] mb-6">Resources</h3>
              <ul className="space-y-4">
                {footerLinks.resources.map((link) => (
                  <li key={link.label}>
                    <Link to={link.href} className="text-slate-200 hover:text-white transition-colors text-xs font-bold uppercase tracking-widest">{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* NEW: Social Media Column (Placed next to Resources) */}
            <div>
              <h3 className="text-white text-[11px] font-black uppercase tracking-[0.2em] mb-6">Connect</h3>
              <div className="flex flex-col gap-4">
                {socialLinks.map((social) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      className="flex items-center gap-3 text-slate-200 hover:text-emerald-400 transition-all group" target='blank'
                    >
                      
                        <Icon className="w-10 h-10 transition-transform hover:scale-110"/>
                      
                      <span className="text-xs font-bold uppercase tracking-widest">{social.label}</span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Footer Bottom Strip */}
      <div className="border-t mx-auto w-full border-white/5 bg-black/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-center gap-4">
          <p className="text-slate-300 w-fit text-center text-[14px] font-black uppercase tracking-[0.3em]">
            &copy; {new Date().getFullYear()} {settings?.org_name || 'Solar Systems India'}
          </p>
          <div className="flex gap-8">
            
          </div>
        </div>
      </div>
    </footer>
  );
}