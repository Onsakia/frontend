import { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './App.css';

import Navigation from './components/Navigation';
import Footer from './components/Footer';
import HeroSection from './sections/HeroSection';
import CapabilitiesSection from './sections/CapabilitiesSection';
import RegionalPresenceSection from './sections/RegionalPresenceSection';
import SectorFocusSection from './sections/SectorFocusSection';
import ProjectsSection from './sections/ProjectsSection';
import ProjectMapSection from './sections/ProjectMapSection';
import ClientsSection from './sections/ClientsSection';
import StaffSection from './sections/StaffSection';
import MissionSection from './sections/MissionSection';
import TeamSection from './sections/TeamSection';
import ContactSection from './sections/ContactSection';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Wait for all sections to mount and ScrollTriggers to initialize
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      
      if (!maxScroll || pinned.length === 0) return;

      // Build ranges and snap targets from pinned sections
      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      // Global snap configuration
      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            // Check if within any pinned range (allow small buffer)
            const inPinned = pinnedRanges.some(
              r => value >= r.start - 0.02 && value <= r.end + 0.02
            );
            
            // If not in a pinned section, allow free scroll
            if (!inPinned) return value;

            // Find nearest pinned center
            const target = pinnedRanges.reduce((closest, r) =>
              Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
              pinnedRanges[0]?.center ?? 0
            );
            
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: 'power2.out',
        }
      });
    }, 500);

    return () => {
      clearTimeout(timer);
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, []);

  return (
    <div className="relative">
      {/* Grain Overlay */}
      <div className="grain-overlay" />
      
      {/* Navigation */}
      <Navigation />
      
      {/* Main Content */}
      <main className="relative">
        {/* Section 1: Hero - z-10 */}
        <HeroSection />
        
        {/* Section 2: Capabilities - z-20 */}
        <CapabilitiesSection />
        
        {/* Section 3: Regional Presence - z-30 */}
        <RegionalPresenceSection />
        
        {/* Section 4: Sector Focus - z-40 */}
        <SectorFocusSection />
        
        {/* Section 5: Projects - z-50 (flowing) */}
        <ProjectsSection />
        
        {/* Section 5.5: Project Map - z-[55] (flowing) */}
        <ProjectMapSection />
        
        {/* Section 5.8: Clients - z-[58] (flowing) */}
        <ClientsSection />
        
        {/* Section 6: Mission & Values - z-60 */}
        <MissionSection />
        
        {/* Section 6.5: Staff/Team - z-[65] (flowing) */}
        <StaffSection />
        
        {/* Section 7: Team & Delivery - z-70 */}
        <TeamSection />
        
        {/* Section 8: Contact - z-80 (flowing) */}
        <ContactSection />
      </main>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default App;
