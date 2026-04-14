import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Zap,  ShieldCheck, ArrowRight, Activity } from 'lucide-react';
import { useData } from '../../contexts/DataContext';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';

// Import certifications
import isoImg from './iso.jpeg';
import iesImg from './iec.jpeg';
import bisImg from './bis.jpeg';
import AllmImg from './Allm.jpeg';

// Fix Leaflet marker icon issue
delete (L.Icon.Default.prototype as any)._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

export default function MapSection() {
  const { projects, fetchProjects } = useData();
  const isTouchDevice = window.matchMedia('(pointer: coarse)').matches || navigator.maxTouchPoints > 0;
  const [isMapInteractive, setIsMapInteractive] = useState(false);
  const navigate = useNavigate();

  // India Bounds
  const indiaBounds: L.LatLngBoundsExpression = [
    [6.4627, 68.1097], 
    [35.5133, 97.3954], 
  ];

  useEffect(() => { fetchProjects(); }, [fetchProjects]);

  const mapProjects = projects.filter(p => p.latitude && p.longitude && p.status === 'active');
  const projectBounds = mapProjects.length > 0 
    ? L.latLngBounds(mapProjects.map(p => [p.latitude, p.longitude]))
    : L.latLngBounds([[8.4, 68.7], [37.6, 97.2]]);

  const cities = [...new Set(mapProjects.map(p => p.city))].slice(0, 8);

  if (mapProjects.length === 0) return null;

  return (
    <section className="relative py-24 bg-[#062c24] overflow-hidden font-sans">
      {/* Soft Background Accents */}
     

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12 items-start">
          
          {/* LEFT CONTENT PANEL */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-emerald-100 mb-8 shadow-sm">
              <Activity className="w-3.5 h-3.5 text-emerald-500" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-emerald-600">Active Grid Network</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white mb-6 tracking-tighter leading-tight">
              Verified <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-sky-600">
                Solar Footprint
              </span>
            </h2>

            {/* Subtitle & Static Dashboard */}
            <div className="mb-10 max-w-md">
              <p className="text-lg text-slate-300 font-medium leading-relaxed mb-6">
                Real-time visualization of our sustainable infrastructure and energy assets across the Indian landscape.
              </p>
              
              <div className="flex items-center gap-6 p-4 rounded-2xl bg-white border border-emerald-100/50">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                    <span className="text-[10px] font-black text-emerald-700 uppercase tracking-wider">Live Assets</span>
                  </div>
                  <div className="text-4xl font-black text-slate-900 leading-none">
                    {mapProjects.length}
                  </div>
                </div>
                <div className="h-10 w-px bg-emerald-200/50" />
                <div>
                  <div className="text-[10px] font-black text-slate-400 uppercase tracking-wider mb-1">Performance</div>
                  <div className="text-sm font-bold text-slate-700">High-Yield <span className="text-emerald-600 font-black">↑</span></div>
                </div>
              </div>
            </div>

            {/* City Selector */}
            <div className="flex flex-wrap gap-2 mb-12">
              {cities.map((city) => (
                <button
                  key={city}
                  onClick={() => navigate(`/projects?city=${city}`)}
                  className="px-4 py-2 rounded-xl text-xs font-bold transition-all bg-white border border-slate-200 text-slate-600 hover:border-emerald-400 hover:text-emerald-600 hover:shadow-md active:scale-95"
                >
                  {city}
                </button>
              ))}
            </div>

            {/* Project List Cards */}
            <div className="space-y-3">
              {mapProjects.slice(0, 3).map((project) => (
                <Link
                  key={project.id}
                  to={`/projects/${project.id}`}
                  className="flex items-center justify-between p-4 rounded-2xl bg-white border border-slate-100 hover:border-emerald-200 hover:shadow-lg transition-all group"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-500 group-hover:text-white transition-colors">
                      <Zap className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-black text-slate-800 line-clamp-1">{project.title}</h4>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{project.city} • {project.capacity_kw}kWp</p>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-500 transition-colors" />
                </Link>
              ))}
            </div>
          </div>

          {/* RIGHT: MAP CONTAINER (Globe badge removed) */}
          <div className="lg:col-span-7 relative">
            <div className="relative aspect-[4/5] sm:aspect-square lg:h-[700px] w-full rounded-[2.5rem] overflow-hidden border-[8px] border-white shadow-[0_20px_60px_rgba(0,0,0,0.06)]">
              
              <div className={`h-full w-full ${isTouchDevice && !isMapInteractive ? 'pointer-events-none grayscale-[0.2]' : ''}`}>
                <MapContainer
                  bounds={projectBounds}
                  boundsOptions={{ padding: [50, 50], maxZoom: 12 }}
                  minZoom={5}
                  maxZoom={18}
                  maxBounds={indiaBounds}
                  maxBoundsViscosity={1.0}
                  scrollWheelZoom={!isTouchDevice || isMapInteractive}
                  className="w-full h-full z-0"
                >
                  <TileLayer 
                    url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
                    attribution='&copy; CARTO'
                    maxZoom={18}
                  />

                  {mapProjects.map((project) => (
                    <Marker key={project.id} position={[project.latitude, project.longitude]}>
                      <Popup>
                        <div className="p-1 text-center font-sans">
                          <p className="font-black text-slate-800 mb-1">{project.title}</p>
                          <p className="text-[10px] font-bold text-emerald-600 uppercase mb-3 tracking-widest">{project.capacity_kw}kW Capacity</p>
                          <Link to={`/projects/${project.id}`} className="inline-block text-[10px] font-black text-white bg-slate-900 px-4 py-2 rounded-lg hover:bg-emerald-600 transition-colors uppercase tracking-tighter">
                            Analysis View
                          </Link>
                        </div>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              </div>

              {/* Interaction Overlay for Mobile */}
              {isTouchDevice && !isMapInteractive && (
                <div 
                  onClick={() => setIsMapInteractive(true)}
                  className="absolute inset-0 z-20 flex items-center justify-center bg-white/30 backdrop-blur-[2px] cursor-pointer"
                >
                  <button className="px-8 py-3 rounded-full bg-white text-emerald-600 text-xs font-black uppercase tracking-widest shadow-xl border border-emerald-100 hover:scale-105 transition-transform">
                    Unlock India Map
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* COMPLIANCE STRIP */}
        <div className="mt-32">
          <div className="text-center mb-12">
             <div className="h-px w-24 bg-gradient-to-r from-transparent via-slate-200 to-transparent mx-auto mb-6" />
             <div className="flex items-center justify-center gap-2 mb-2">
               <ShieldCheck className="w-4 h-4 text-emerald-500" />
               <span className="text-[15px] font-black text-slate-400 uppercase tracking-[0.4em]">Quality Assurance Standards</span>
             </div>
          </div>
          
<div className="flex flex-wrap items-center justify-center gap-12 lg:gap-20 opacity-100">            {[iesImg, isoImg, AllmImg, bisImg].map((img, i) => (
              <img key={i} src={img} alt="Compliance Logo" className="h-10 w-auto object-contain" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}