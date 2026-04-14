import { useEffect } from 'react';
import { useData } from '../contexts/DataContext';
import Header from '../sections/public/Header';
import Hero from '../sections/public/Hero';
import SearchSection from '../sections/public/SearchSection';
import ProjectsCarousel from '../sections/public/ProjectsCarousel';
import MapSection from '../sections/public/MapSection';
import ReviewsSection from '../sections/public/ReviewsSection';
import InquirySection from '../sections/public/InquirySection';
import Footer from '../sections/public/Footer';
import { useSEO } from '../hooks/useSEO';
import PartnersStrip from '../pages/PartnersStrip';
// Make sure the path matches where you saved the BusinessModels.tsx file!
import BusinessModels from '../sections/public/BusinessModels';
import ChooseUs from './ChooseUs';

export default function HomePage() {
  const { fetchProjects, fetchApprovedReviews, fetchSettings } = useData();

  useSEO({
    title: 'Solar Panel Installation in Nellore, Andhra Pradesh | Ever Green Solar Systems',
    description:
      'Ever Green Solar Systems provides rooftop solar panel installation, maintenance, and commercial solar EPC services in Nellore and across Andhra Pradesh.',
    path: '/home',
  });

  useEffect(() => {
    fetchProjects();
    fetchApprovedReviews();
    fetchSettings();
  }, [fetchProjects, fetchApprovedReviews, fetchSettings]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#1a0a2e] via-purple-950/40 to-[#0c0a1a] text-white">
      <Header />
      <main>
        <Hero />
        <ProjectsCarousel />
        <BusinessModels />
        <SearchSection />
        <PartnersStrip />
        <ChooseUs/>
        <MapSection />
        <ReviewsSection />
        <InquirySection />
      </main>
      <Footer />
    </div>
  );
}
