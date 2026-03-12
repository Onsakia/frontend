import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Wheat, Trees, Plane, Users, HardHat, Sun, Factory, Leaf, ChevronRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Sector {
  name: string;
  icon: React.ElementType;
  description: string;
  services: string[];
}

const sectors: Sector[] = [
  {
    name: 'Agriculture',
    icon: Wheat,
    description: 'Supporting sustainable agricultural development through spatial analysis and climate-smart practices.',
    services: [
      'Agricultural land use mapping and zoning',
      'Crop monitoring and yield estimation',
      'Irrigation planning and water management',
      'Climate-smart agriculture assessments',
      'Farm boundary delineation and registration',
      'Agro-ecological zone mapping'
    ]
  },
  {
    name: 'Natural Resources',
    icon: Trees,
    description: 'Comprehensive natural resource management for sustainable ecosystem stewardship.',
    services: [
      'Forest cover mapping and monitoring',
      'Biodiversity assessments and protected area management',
      'Water resource mapping and watershed analysis',
      'Mineral exploration support',
      'Wildlife corridor mapping',
      'Ecosystem service valuation'
    ]
  },
  {
    name: 'Tourism',
    icon: Plane,
    description: 'Tourism development planning and site mapping for sustainable growth.',
    services: [
      'Tourism site inventory and mapping',
      'Attraction accessibility analysis',
      'Tourism carrying capacity assessments',
      'Heritage site documentation',
      'Eco-tourism route planning',
      'Visitor flow analysis and management'
    ]
  },
  {
    name: 'Community Development',
    icon: Users,
    description: 'Community-centered planning and participatory mapping for inclusive development.',
    services: [
      'Participatory mapping and community engagement',
      'Land tenure and customary boundary mapping',
      'Socio-economic baseline surveys',
      'Community resource mapping',
      'Resettlement action planning',
      'Stakeholder consultation facilitation'
    ]
  },
  {
    name: 'Infrastructure & Utilities',
    icon: HardHat,
    description: 'Planning and assessment services for infrastructure development projects.',
    services: [
      'Transportation corridor planning',
      'Utility network mapping and analysis',
      'Site selection and feasibility studies',
      'Environmental and social impact assessments',
      'Right-of-way mapping',
      'Construction monitoring and progress tracking'
    ]
  },
  {
    name: 'Climate & Energy',
    icon: Sun,
    description: 'Climate action and renewable energy planning for a sustainable future.',
    services: [
      'Solar and wind site suitability analysis',
      'Renewable energy resource assessment',
      'Climate vulnerability mapping',
      'Carbon sequestration potential analysis',
      'Energy infrastructure planning',
      'Climate adaptation planning'
    ]
  },
  {
    name: 'Carbon Accounting',
    icon: Factory,
    description: 'Comprehensive carbon accounting services for organizations and projects.',
    services: [
      'Carbon footprint assessment and reporting',
      'National GHG inventory compilation (IPCC Tier 1, 2, 3)',
      'VCS (Verified Carbon Standard) project formulation and design',
      'MRV (Measurement, Reporting, Verification) system design and development',
      'Carbon credit quantification and verification support',
      'Corporate sustainability reporting',
      'Emission reduction project development',
      'AFOLU (Agriculture, Forestry, Land Use) carbon accounting'
    ]
  },
  {
    name: 'Land Administration',
    icon: Leaf,
    description: 'Modern land administration systems for tenure security and efficient governance.',
    services: [
      'Land Information Management Systems (LIMS)',
      'Cadastral mapping and parcel surveys',
      'Land registration and titling support',
      'Spatial planning and zoning',
      'Property valuation systems',
      'Land dispute resolution mapping'
    ]
  }
];

export default function SectorFocusSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const topLineRef = useRef<HTMLDivElement>(null);
  const sectorItemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const [selectedSector, setSelectedSector] = useState<number | null>(null);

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

      // Sector cards animation
      sectorItemsRef.current.forEach((item, i) => {
        if (item) {
          gsap.fromTo(item,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              delay: i * 0.05,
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
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="sectors"
      className="section-flowing z-40 bg-geo-sky py-20"
    >
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="/sector_fields_aerial.jpg"
          alt="Aerial fields"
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
            Sectors
          </h2>
          <p className="body-text text-geo-slate max-w-xl">
            We serve diverse industries with tailored geospatial and environmental solutions. Click on any sector to explore our services.
          </p>
        </div>

        {/* Two Column Layout */}
        <div className="grid lg:grid-cols-2 gap-8">
          {/* Sector List */}
          <div className="space-y-3">
            {sectors.map((sector, i) => (
              <div
                key={sector.name}
                ref={el => { sectorItemsRef.current[i] = el; }}
                className={`bg-white/90 backdrop-blur-sm rounded-xl p-4 shadow-card hover:shadow-card-hover transition-all cursor-pointer will-change-transform ${
                  selectedSector === i ? 'ring-2 ring-geo-blue' : ''
                }`}
                onClick={() => setSelectedSector(selectedSector === i ? null : i)}
              >
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-geo-blue/10 flex items-center justify-center">
                    <sector.icon className="w-6 h-6 text-geo-blue" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-semibold text-geo-navy">{sector.name}</h3>
                      <ChevronRight className={`w-5 h-5 text-geo-slate transition-transform flex-shrink-0 ${selectedSector === i ? 'rotate-90' : ''}`} />
                    </div>
                    <p className="text-geo-slate text-sm mt-1 line-clamp-1">{sector.description}</p>
                  </div>
                </div>
                
                {/* Expanded Services */}
                {selectedSector === i && (
                  <div className="mt-4 pt-4 border-t border-geo-navy/10">
                    <p className="text-sm text-geo-slate mb-3 font-medium">Key Services:</p>
                    <ul className="space-y-2">
                      {sector.services.map((service, idx) => (
                        <li key={idx} className="text-geo-navy text-sm flex items-start gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-geo-blue mt-2 flex-shrink-0" />
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Right Side - Image and Info */}
          <div className="hidden lg:block">
            <div className="sticky top-24 space-y-6">
              {/* Image */}
              <div className="rounded-2xl shadow-card overflow-hidden">
                <img
                  src="/sector_panel_water_resources.jpg"
                  alt="Water resources"
                  className="w-full h-64 object-cover"
                />
              </div>

              {/* Info Card */}
              <div className="bg-white/90 backdrop-blur-sm rounded-xl p-6 shadow-card">
                <h3 className="font-heading font-semibold text-geo-navy mb-2">
                  Industry Expertise
                </h3>
                <p className="text-geo-slate text-sm mb-4">
                  From field data to decision-ready maps, we deliver tailored solutions across multiple sectors.
                </p>
                <div className="flex flex-wrap gap-2">
                  {sectors.slice(0, 4).map((s) => (
                    <span key={s.name} className="px-3 py-1 bg-geo-sky rounded-full text-xs text-geo-navy font-medium">
                      {s.name}
                    </span>
                  ))}
                  <span className="px-3 py-1 bg-geo-blue/10 rounded-full text-xs text-geo-blue font-medium">
                    +{sectors.length - 4} more
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
