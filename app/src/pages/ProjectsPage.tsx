import { useEffect, useState, useCallback } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { MapPin, Zap, ArrowRight, Filter, X, Search, Grid3X3, List } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { useData } from '../contexts/DataContext';
import Header from '../sections/public/Header';
import Footer from '../sections/public/Footer';
import { getOptimizedImageUrl } from '../lib/image';
import { useSEO } from '../hooks/useSEO';
import type { Project } from '../types';
import SolarInstallationGraphic from './solarinstallationgraphic';  

// Project Card Component
function ProjectCard({ project, viewMode }: { project: Project; viewMode: 'grid' | 'list' }) {
  if (viewMode === 'list') {
    return (
      <Link
        to={`/projects/${project.id}`}
        className="group flex flex-col sm:flex-row gap-5 p-5 rounded-[2rem] bg-white/70 backdrop-blur-xl border border-white/40 shadow-md hover:shadow-2xl hover:-translate-y-1 transition-all duration-300"
      >
        {/* Image */}
        <div className="w-full sm:w-60 h-48 rounded-2xl overflow-hidden">
          <img
            src={getOptimizedImageUrl(project.images[0])}
            className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
            alt={project.title}
          />
        </div>

        {/* Content */}
        <div className="flex-1 flex flex-col justify-center">
          <h3 className="text-xl font-extrabold text-slate-800 group-hover:text-emerald-600 transition">
            {project.title}
          </h3>

          {/* FIX: Changed text-slate-200 to text-slate-600 so it is readable on white */}
          <p className="text-sm text-slate-600 mt-2 line-clamp-2">
            {project.description}
          </p>

          <div className="flex gap-6 mt-4 text-sm font-semibold text-slate-500">
            <span className="flex items-center gap-1">
              <MapPin className="w-4 h-4 text-emerald-500" />
              {project.city}
            </span>
            <span className="flex items-center gap-1 text-lime-600">
              <Zap className="w-4 h-4" />
              {project.capacity_kw} kW
            </span>
          </div>
        </div>

        <ArrowRight className="hidden sm:block w-5 h-5 text-slate-400 group-hover:text-emerald-500 group-hover:translate-x-1 transition self-center mr-4" />
      </Link>
    );
  }

  return (
    <Link
      to={`/projects/${project.id}`}
      className="group relative rounded-[2rem] overflow-hidden bg-white/80 backdrop-blur-xl border border-white/40 shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-500"
    >
      {/* Image */}
      <div className="h-56 overflow-hidden">
        <img
          src={getOptimizedImageUrl(project.images[0])}
          className="w-full h-full object-cover group-hover:scale-110 transition duration-700"
          alt={project.title}
        />
      </div>

      {/* Glow Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent opacity-0 group-hover:opacity-100 transition" />

      {/* Content */}
      <div className="p-6">
        <h3 className="text-lg font-extrabold text-slate-800 group-hover:text-emerald-600 transition">
          {project.title}
        </h3>

        <p className="text-sm text-slate-600 mt-2 line-clamp-2">
          {project.description}
        </p>

        <div className="flex justify-between items-center mt-5 text-sm font-semibold">
          <span className="flex items-center gap-1 text-slate-500">
            <MapPin className="w-4 h-4 text-emerald-500" />
            {project.city}
          </span>

          <span className="flex items-center gap-1 text-lime-600">
            <Zap className="w-4 h-4" />
            {project.capacity_kw} kW
          </span>
        </div>
      </div>
    </Link>
  );
}

export default function ProjectsPage() {
  const { projects, fetchProjects } = useData();
  const [searchParams, setSearchParams] = useSearchParams();
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid');
  const [showFilters, setShowFilters] = useState(false);
  
  const searchParamVal = searchParams.get('search') ?? '';
  const cityParamVal = searchParams.get('city') ?? '';
  const statusParamVal = searchParams.get('status') ?? '';
  const minCapParamVal = searchParams.get('minCapacity') ?? '';
  const maxCapParamVal = searchParams.get('maxCapacity') ?? '';

  const [searchQuery, setSearchQuery] = useState(searchParamVal);
  const [selectedCity, setSelectedCity] = useState(cityParamVal);
  const [selectedStatus, setSelectedStatus] = useState(statusParamVal);
  const [minCapacity, setMinCapacity] = useState(minCapParamVal);
  const [maxCapacity, setMaxCapacity] = useState(maxCapParamVal);

  useSEO({
    title: 'Solar Projects in Nellore and Andhra Pradesh | Ever Green Solar Systems',
    description:
      'Browse residential, commercial, and industrial solar installations delivered by Ever Green Solar Systems in Nellore and Andhra Pradesh.',
    path: '/projects',
  });

  const cities = [...new Set(projects.map((p) => p.city))].sort();

  useEffect(() => {
    fetchProjects();
  }, [fetchProjects]);

  const filteredProjects = projects.filter((project) => {
    const matchesSearch =
      !searchQuery ||
      project.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      project.capacity_kw.toString().includes(searchQuery);

    const matchesCity = !selectedCity || project.city === selectedCity;
    const matchesStatus = !selectedStatus || project.status === selectedStatus;
    const matchesMinCapacity = !minCapacity || project.capacity_kw >= parseFloat(minCapacity);
    const matchesMaxCapacity = !maxCapacity || project.capacity_kw <= parseFloat(maxCapacity);

    return matchesSearch && matchesCity && matchesStatus && matchesMinCapacity && matchesMaxCapacity;
  });

  const applyFilters = useCallback(() => {
    const params: Record<string, string> = {};
    if (searchQuery) params.search = searchQuery;
    if (selectedCity) params.city = selectedCity;
    if (selectedStatus) params.status = selectedStatus;
    if (minCapacity) params.minCapacity = minCapacity;
    if (maxCapacity) params.maxCapacity = maxCapacity;
    setSearchParams(params);
  }, [searchQuery, selectedCity, selectedStatus, minCapacity, maxCapacity, setSearchParams]);

  const clearFilters = () => {
    setSearchQuery('');
    setSelectedCity('');
    setSelectedStatus('');
    setMinCapacity('');
    setMaxCapacity('');
    setSearchParams({});
  };

  const hasActiveFilters = searchQuery || selectedCity || selectedStatus || minCapacity || maxCapacity;

  return (
    <div className="min-h-screen bg-emerald-900 relative overflow-hidden">
      
      {/* bright teal and green glows */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-teal-500/20 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-emerald-500/20 blur-[120px] rounded-full" />
      <Header />

      <main className="pt-32 pb-24 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          {/* Hero Section with Animation */}
          <div className="mb-16 grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-2 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 rounded-full text-sm font-bold mb-6 animate-in fade-in slide-in-from-bottom-4">
                Powered by Ever Green Solar
              </div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white mb-6 tracking-tight animate-in fade-in slide-in-from-bottom-6 delay-150">
                Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-lime-400 drop-shadow-[0_0_30px_rgba(16,185,129,0.3)]">Solar Portfolio</span>
              </h1>
              <p className="text-lg text-slate-100 font-medium max-w-xl leading-relaxed animate-in fade-in slide-in-from-bottom-8 delay-300">
                Explore our diverse installations across India. From seamless residential rooftop fittings to massive industrial solar farms, see how we bring renewable energy to life step-by-step.
              </p>
            </div>
            
            {/* The Interactive Installation Graphic */}
            <div className="animate-in fade-in zoom-in-95 duration-700 delay-500 hidden sm:block">
               <SolarInstallationGraphic />
            </div>
          </div>

          {/* Action Bar */}
          <div className="mb-10 space-y-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400 group-focus-within:text-emerald-500 transition-colors" />
                <Input
                  type="text"
                  placeholder="Search projects by name, city, or kW..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && applyFilters()}
                  className="pl-12 py-7 bg-white border-lime-100 text-slate-800 placeholder:text-slate-400 focus:border-emerald-400 focus:ring-emerald-400/10 shadow-sm rounded-2xl font-medium"
                />
              </div>

              <div className="flex gap-4">
                <Button
                  variant="outline"
                  onClick={() => setShowFilters(!showFilters)}
                  className={`py-7 px-6 rounded-2xl border-lime-100 font-bold ${showFilters ? 'bg-emerald-50 border-emerald-200 text-emerald-600' : 'bg-white text-slate-600 hover:bg-slate-50'}`}
                >
                  <Filter className="w-5 h-5 mr-2" />
                  Filters
                  {hasActiveFilters ? (
                    <span className="ml-3 w-6 h-6 rounded-full bg-emerald-500 text-white text-[10px] flex items-center justify-center shadow-md">
                      {[selectedCity, selectedStatus, minCapacity, maxCapacity].filter(Boolean).length + (searchQuery ? 1 : 0)}
                    </span>
                  ) : null}
                </Button>

                <div className="flex p-1 bg-white border border-lime-100 rounded-2xl shadow-sm h-14 my-auto">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 w-12 rounded-xl flex items-center justify-center transition-all ${viewMode === 'grid' ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20' : 'text-slate-400 hover:text-emerald-500'}`}
                    aria-label="Grid view"
                  >
                    <Grid3X3 className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 w-12 rounded-xl flex items-center justify-center transition-all ${viewMode === 'list' ? 'bg-emerald-500 text-white shadow-md shadow-emerald-500/20' : 'text-slate-400 hover:text-emerald-500'}`}
                    aria-label="List view"
                  >
                    <List className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Filter Panel */}
            {showFilters && (
              <div className="p-8 rounded-3xl bg-white border border-lime-100 shadow-xl shadow-emerald-900/5 animate-in fade-in slide-in-from-top-4 duration-300">
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
                  <div>
                    <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Location</label>
                    <select
                      value={selectedCity}
                      onChange={(e) => setSelectedCity(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-100 text-slate-800 font-bold focus:border-emerald-400 focus:outline-none transition-all"
                    >
                      <option value="">All Cities</option>
                      {cities.map((city) => (
                        <option key={city} value={city}>{city}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Project Status</label>
                    <select
                      value={selectedStatus}
                      onChange={(e) => setSelectedStatus(e.target.value)}
                      className="w-full h-12 px-4 rounded-xl bg-slate-50 border border-slate-100 text-slate-800 font-bold focus:border-emerald-400 focus:outline-none transition-all"
                    >
                      <option value="">All Status</option>
                      <option value="active">Active</option>
                      <option value="pending">Pending</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Min Capacity (kW)</label>
                    <Input
                      type="number"
                      placeholder="0"
                      value={minCapacity}
                      onChange={(e) => setMinCapacity(e.target.value)}
                      className="h-12 bg-slate-50 border-slate-100 text-slate-800 font-bold rounded-xl"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-extrabold text-slate-400 uppercase tracking-widest mb-3">Max Capacity (kW)</label>
                    <Input
                      type="number"
                      placeholder="Any"
                      value={maxCapacity}
                      onChange={(e) => setMaxCapacity(e.target.value)}
                      className="h-12 bg-slate-50 border-slate-100 text-slate-800 font-bold rounded-xl"
                    />
                  </div>
                </div>

                <div className="flex gap-3 pt-6 border-t border-slate-100">
                  <Button onClick={applyFilters} className="bg-emerald-500 text-white hover:bg-emerald-600 font-bold px-8 h-12 rounded-xl shadow-md shadow-emerald-500/20 border-0">
                    Apply Filters
                  </Button>
                  <Button variant="ghost" onClick={clearFilters} className="text-slate-500 hover:text-red-500 font-bold px-6 h-12 rounded-xl">
                    <X className="w-4 h-4 mr-2" />
                    Reset All
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Results Summary */}
          <div className="mb-8 flex items-center justify-between px-2">
            <p className="text-slate-300 font-bold text-sm uppercase tracking-wider">
              Showing <span className="text-emerald-400">{filteredProjects.length}</span> verified projects
            </p>
          </div>

          {/* Project List */}
          {filteredProjects.length > 0 ? (
            <div className={viewMode === 'grid' ? 'grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8' : 'space-y-6'}>
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} viewMode={viewMode} />
              ))}
            </div>
          ) : (
            <div className="text-center py-24 bg-white rounded-[3rem] border border-lime-100 border-dashed">
              <div className="w-24 h-24 rounded-full bg-emerald-50 flex items-center justify-center mx-auto mb-6 shadow-inner">
                <Search className="w-10 h-10 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-extrabold text-slate-800 mb-2 tracking-tight">No projects matched</h3>
              <p className="text-slate-400 font-medium mb-8">Try adjusting your filters or search terms</p>
              {hasActiveFilters && (
                <Button onClick={clearFilters} className="bg-emerald-500 text-white hover:bg-emerald-600 font-bold rounded-full px-8 py-6 h-auto border-0">
                  Clear All Filters
                </Button>
              )}
            </div>
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}