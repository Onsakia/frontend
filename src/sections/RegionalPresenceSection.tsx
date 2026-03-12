import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MapPin, Building2, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const offices = [
  { city: 'Nairobi, Kenya', role: 'Headquarters', flag: '🇰🇪', coords: { x: 58, y: 52 } },
  { city: 'Windhoek, Namibia', role: 'Regional Office', flag: '🇳🇦', coords: { x: 42, y: 78 } },
  { city: 'Kampala, Uganda', role: 'Regional Office', flag: '🇺🇬', coords: { x: 56, y: 48 } },
  { city: 'Lilongwe, Malawi', role: 'Regional Office', flag: '🇲🇼', coords: { x: 62, y: 62 } },
  { city: 'Freetown, Sierra Leone', role: 'Regional Office', flag: '🇸🇱', coords: { x: 28, y: 42 } },
];

// Countries across IGAD, SADC, ECOWAS and ECCAS regions
const coverageCountries = [
  // IGAD Region
  'Kenya', 'Ethiopia', 'Somalia', 'Uganda', 'Djibouti', 'Eritrea', 'South Sudan', 'Sudan',
  // SADC Region
  'Tanzania', 'Rwanda', 'Burundi', 'Namibia', 'Botswana', 'Zimbabwe', 'Zambia', 'Malawi',
  'Mozambique', 'South Africa', 'Lesotho', 'Eswatini', 'Angola', 'DRC', 'Madagascar', 'Comoros',
  'Seychelles', 'Mauritius',
  // ECOWAS Region (West Africa)
  'Sierra Leone', 'Liberia', 'Guinea', 'Guinea-Bissau', 'Gambia', 'Senegal', 'Mali', 'Burkina Faso',
  'Ivory Coast', 'Ghana', 'Togo', 'Benin', 'Nigeria', 'Niger', 'Cape Verde',
  // ECCAS Region (Central Africa)
  'Cameroon', 'Central African Republic', 'Chad', 'Congo', 'Equatorial Guinea', 'Gabon', 'São Tomé and Príncipe'
];

export default function RegionalPresenceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const topLineRef = useRef<HTMLDivElement>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const officeItemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const statsRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // H2 animation
      gsap.fromTo(h2Ref.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: h2Ref.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: true,
          }
        }
      );

      // Top line animation
      gsap.fromTo(topLineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          scrollTrigger: {
            trigger: topLineRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: true,
          }
        }
      );

      // Map animation
      gsap.fromTo(mapContainerRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: mapContainerRef.current,
            start: 'top 85%',
            end: 'top 60%',
            scrub: true,
          }
        }
      );

      // Office items animation
      officeItemsRef.current.forEach((item, i) => {
        if (item) {
          gsap.fromTo(item,
            { x: 30, opacity: 0 },
            {
              x: 0,
              opacity: 1,
              delay: i * 0.1,
              scrollTrigger: {
                trigger: item,
                start: 'top 90%',
                end: 'top 70%',
                scrub: true,
              }
            }
          );
        }
      });

      // Stats animation
      gsap.fromTo(statsRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 90%',
            end: 'top 70%',
            scrub: true,
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="regional-presence"
      className="section-flowing z-30 bg-geo-sky py-20"
    >
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="/presence_farmland_aerial.jpg"
          alt="Aerial farmland"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-geo-sky/95 via-geo-sky/80 to-geo-sky/60" />
      </div>

      {/* Top Hairline */}
      <div
        ref={topLineRef}
        className="absolute hairline will-change-transform"
        style={{ left: '6vw', top: '8vh', width: '88vw', transformOrigin: 'left' }}
      />

      <div className="relative px-[6vw]">
        {/* Header */}
        <div className="mb-12">
          <h2
            ref={h2Ref}
            className="font-heading heading-2 text-geo-navy mb-4 will-change-transform"
          >
            Regional Presence
          </h2>
          <p className="body-text text-geo-slate max-w-xl">
            With offices across East, West, and Southern Africa, we deliver geospatial and environmental solutions throughout the IGAD, ECOWAS, and SADC regions.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Left Column - Map */}
          <div>
            {/* Map Container */}
            <div
              ref={mapContainerRef}
              className="bg-white rounded-2xl shadow-card overflow-hidden will-change-transform mb-6"
            >
              <div className="w-full h-80 relative bg-gradient-to-b from-geo-sky/30 to-geo-sand/20">
                <svg viewBox="0 0 100 100" className="w-full h-full" preserveAspectRatio="xMidYMid meet">
                  <defs>
                    <linearGradient id="africaGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#E8EDF3" />
                      <stop offset="100%" stopColor="#D4DDE8" />
                    </linearGradient>
                    <filter id="glow">
                      <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
                      <feMerge>
                        <feMergeNode in="coloredBlur"/>
                        <feMergeNode in="SourceGraphic"/>
                      </feMerge>
                    </filter>
                  </defs>
                  
                  {/* Africa Continent */}
                  <path
                    d="M45,8 C50,7 55,8 58,10 C62,12 65,15 66,20 C67,25 66,30 64,35 C63,40 65,45 68,50 C71,55 74,60 76,65 C78,70 79,75 77,80 C75,85 71,89 66,91 C61,93 55,94 50,93 C45,92 40,90 36,87 C32,84 29,80 27,75 C25,70 24,65 25,60 C26,55 28,50 31,45 C34,40 36,35 35,30 C34,25 32,20 34,15 C36,10 40,8 45,8 Z"
                    fill="url(#africaGradient)"
                    stroke="#2F6BFF"
                    strokeWidth="0.5"
                  />
                  
                  {/* Country boundaries */}
                  <g stroke="#CBD5E1" strokeWidth="0.3" fill="none" opacity="0.6">
                    <path d="M25,25 Q35,22 45,25" />
                    <path d="M45,25 Q55,22 65,25" />
                    <path d="M58,25 Q60,35 58,45" />
                    <path d="M58,45 Q62,50 66,55" />
                    <path d="M45,35 Q52,38 58,35" />
                    <path d="M45,45 Q52,48 58,45" />
                    <path d="M40,65 Q50,68 60,65" />
                    <path d="M42,75 Q50,78 58,75" />
                    <path d="M30,35 Q32,45 30,55" />
                    <path d="M30,55 Q35,60 40,58" />
                  </g>
                  
                  {/* Coverage Area */}
                  <ellipse cx="58" cy="50" rx="28" ry="35" fill="#2F6BFF" opacity="0.06" />
                  
                  {/* Office Locations with Pulse Animation */}
                  {offices.map((office, i) => (
                    <g key={office.city}>
                      <circle 
                        cx={office.coords.x} 
                        cy={office.coords.y} 
                        r={office.role === 'Headquarters' ? 4 : 3}
                        fill="none"
                        stroke="#2F6BFF"
                        strokeWidth="0.8"
                        opacity="0.4"
                      >
                        <animate 
                          attributeName="r" 
                          values={`${office.role === 'Headquarters' ? 4 : 3};${office.role === 'Headquarters' ? 7 : 5};${office.role === 'Headquarters' ? 4 : 3}`} 
                          dur="2s" 
                          repeatCount="indefinite"
                          begin={`${i * 0.5}s`}
                        />
                        <animate 
                          attributeName="opacity" 
                          values="0.4;0;0.4" 
                          dur="2s" 
                          repeatCount="indefinite"
                          begin={`${i * 0.5}s`}
                        />
                      </circle>
                      <circle 
                        cx={office.coords.x} 
                        cy={office.coords.y} 
                        r={office.role === 'Headquarters' ? 3 : 2}
                        fill="#2F6BFF"
                        filter="url(#glow)"
                      />
                    </g>
                  ))}
                  
                  {/* Labels */}
                  <text x="62" y="51" fontSize="2.5" fill="#0E1A2F" fontWeight="600">Nairobi</text>
                  <text x="46" y="77" fontSize="2.5" fill="#0E1A2F" fontWeight="600">Windhoek</text>
                  <text x="60" y="46" fontSize="2.5" fill="#0E1A2F" fontWeight="600">Kampala</text>
                  <text x="66" y="61" fontSize="2.5" fill="#0E1A2F" fontWeight="600">Lilongwe</text>
                  <text x="26" y="40" fontSize="2.5" fill="#0E1A2F" fontWeight="600">Freetown</text>
                </svg>
                
                {/* Map Legend */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-geo-blue" />
                      <span className="text-xs text-geo-slate">HQ</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 rounded-full bg-geo-blue" />
                      <span className="text-xs text-geo-slate">Office</span>
                    </div>
                  </div>
                  <div className="text-xs text-geo-slate bg-white/80 px-2 py-1 rounded-full">
                    IGAD, ECOWAS & SADC Coverage
                  </div>
                </div>
              </div>
            </div>

            {/* Office List */}
            <div className="space-y-3">
              <div className="micro-text text-geo-slate mb-2">OFFICE LOCATIONS</div>
              {offices.map((office, i) => (
                <div
                  key={office.city}
                  ref={el => { officeItemsRef.current[i] = el; }}
                  className="flex items-center gap-4 p-4 bg-white/90 backdrop-blur-sm rounded-xl will-change-transform shadow-card hover:shadow-card-hover transition-shadow"
                >
                  <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                    office.role === 'Headquarters' ? 'bg-geo-blue' : 'bg-geo-blue/10'
                  }`}>
                    {office.role === 'Headquarters' ? (
                      <Building2 className="w-5 h-5 text-white" />
                    ) : (
                      <MapPin className="w-5 h-5 text-geo-blue" />
                    )}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-geo-navy">{office.city}</h3>
                    <p className="text-geo-slate text-sm">{office.role}</p>
                  </div>
                  <span className="text-2xl">{office.flag}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Regional Experience */}
          <div>
            <div ref={statsRef} className="will-change-transform">
              <div className="micro-text text-geo-slate mb-4">REGIONAL EXPERIENCE</div>
              
              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 text-center shadow-card">
                  <Globe className="w-6 h-6 text-geo-blue mx-auto mb-2" />
                  <p className="text-2xl font-bold text-geo-navy">44+</p>
                  <p className="text-xs text-geo-slate">Countries</p>
                </div>
                <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 text-center shadow-card">
                  <MapPin className="w-6 h-6 text-geo-blue mx-auto mb-2" />
                  <p className="text-2xl font-bold text-geo-navy">5</p>
                  <p className="text-xs text-geo-slate">Offices</p>
                </div>
                <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 text-center shadow-card">
                  <Building2 className="w-6 h-6 text-geo-blue mx-auto mb-2" />
                  <p className="text-2xl font-bold text-geo-navy">3</p>
                  <p className="text-xs text-geo-slate">Regional Blocs</p>
                </div>
              </div>
              
              {/* Coverage Countries */}
              <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 shadow-card">
                <p className="text-sm font-medium text-geo-navy mb-3">Coverage: IGAD, ECOWAS & SADC Member States</p>
                <div className="flex flex-wrap gap-1.5">
                  {coverageCountries.slice(0, 15).map((country) => (
                    <span key={country} className="px-2.5 py-1 bg-geo-sky rounded-full text-xs text-geo-navy font-medium">
                      {country}
                    </span>
                  ))}
                  <span className="px-2.5 py-1 bg-geo-blue/10 rounded-full text-xs text-geo-blue font-medium">
                    +{coverageCountries.length - 15} more
                  </span>
                </div>
              </div>

              {/* Regional Blocs Info */}
              <div className="mt-6 space-y-4">
                <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 shadow-card">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-geo-blue/10 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-geo-blue" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-geo-navy">IGAD Region</h4>
                      <p className="text-xs text-geo-slate">Intergovernmental Authority on Development</p>
                    </div>
                  </div>
                  <p className="text-sm text-geo-slate">
                    Covering 8 member states in the Horn of Africa and Nile Valley, focusing on regional cooperation and development.
                  </p>
                </div>

                <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 shadow-card">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-geo-blue/10 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-geo-blue" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-geo-navy">ECOWAS Region</h4>
                      <p className="text-xs text-geo-slate">Economic Community of West African States</p>
                    </div>
                  </div>
                  <p className="text-sm text-geo-slate">
                    Serving 15 member states in West Africa, providing expertise in environmental assessments, climate resilience, and sustainable development.
                  </p>
                </div>

                <div className="bg-white/90 backdrop-blur-sm rounded-xl p-5 shadow-card">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-lg bg-geo-blue/10 flex items-center justify-center">
                      <Globe className="w-5 h-5 text-geo-blue" />
                    </div>
                    <div>
                      <h4 className="font-semibold text-geo-navy">SADC Region</h4>
                      <p className="text-xs text-geo-slate">Southern African Development Community</p>
                    </div>
                  </div>
                  <p className="text-sm text-geo-slate">
                    Serving 16 member states in Southern Africa with expertise in land management, climate action, and environmental planning.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
