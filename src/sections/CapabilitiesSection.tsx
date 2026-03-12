import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { 
  Map, 
  Satellite, 
  Database, 
  GraduationCap, 
  TreePine, 
  BarChart3,
  CloudSun,
  Leaf,
  ChevronDown,
  ChevronUp,
  FileText
} from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface Capability {
  icon: React.ElementType;
  title: string;
  shortDesc: string;
  fullDesc: string;
  details: string[];
}

const capabilities: Capability[] = [
  {
    icon: CloudSun,
    title: 'Climate Change Modeling & Reporting',
    shortDesc: 'National communications, BTR, NDC compilation',
    fullDesc: 'Comprehensive climate change reporting and modeling services for national and international frameworks.',
    details: [
      'National Communications to UNFCCC',
      'Biennial Transparency Reports (BTR)',
      'Nationally Determined Contributions (NDC) compilation',
      'MRV/ETF Framework design and development',
      'MRV/ETF Framework reviews and assessments',
      'GHG inventory development and QA/QC',
      'Climate mitigation and adaptation planning'
    ]
  },
  {
    icon: Leaf,
    title: 'Landscape Restoration & Regeneration',
    shortDesc: 'Climate-smart land use planning and ecosystem restoration',
    fullDesc: 'End-to-end landscape restoration services from planning to implementation and monitoring.',
    details: [
      'Climate-smart land use planning',
      'Fenceline contrasting for restoration options',
      'Experimental restoration gradient designs',
      'Field data sampling and collection (Biodiversity, Soil, Water/Hydrology)',
      'Biomass assessment and carbon stock estimation',
      'Socio-economic baseline surveys',
      'Ecosystem restoration profiling',
      'Business case design for restoration investments',
      'Investment options for governments, NGOs, and local communities'
    ]
  },
  {
    icon: FileText,
    title: 'Land Information Management Systems',
    shortDesc: 'Comprehensive land administration and cadastral solutions',
    fullDesc: 'End-to-end land information system development for efficient land administration, tenure security, and spatial planning.',
    details: [
      'Land Information Management System (LIMS) design and development',
      'Business process analysis and re-engineering',
      'Cadastral mapping and parcel digitization',
      'Land tenure documentation and registration',
      'Spatial data infrastructure (SDI) implementation',
      'Custom web portals for land services',
      'Automated valuation and revenue collection systems',
      'Integration with national land registries',
      'Capacity building for land administration staff'
    ]
  },
  {
    icon: Map,
    title: 'GIS & Remote Sensing',
    shortDesc: 'Advanced spatial analysis and geospatial solutions',
    fullDesc: 'Comprehensive GIS and remote sensing services for mapping, monitoring, and spatial analysis across diverse applications.',
    details: [
      'High-resolution land use/land cover mapping',
      'Change detection and time-series analysis',
      'Satellite imagery interpretation and classification',
      'Spatial data infrastructure development',
      'Cartographic design and map production',
      '3D terrain modeling and visualization',
      'Drone-based aerial surveys and photogrammetry',
      'GPS/GNSS data collection and processing'
    ]
  },
  {
    icon: Satellite,
    title: 'Data Acquisition & Field Surveys',
    shortDesc: 'Comprehensive field data collection and validation',
    fullDesc: 'Professional field data collection services ensuring accurate, reliable, and validated geospatial information.',
    details: [
      'Ground truthing and validation surveys',
      'GPS/GNSS precise positioning surveys',
      'Topographic and cadastral surveys',
      'Environmental baseline data collection',
      'Socio-economic household surveys',
      'Biomass and carbon stock field measurements',
      'Soil sampling and analysis coordination',
      'Hydrological and water resource assessments',
      'Biodiversity and ecological surveys'
    ]
  },
  {
    icon: Database,
    title: 'Application Development & Systems',
    shortDesc: 'Custom web applications and database solutions',
    fullDesc: 'Development of custom geospatial applications, web platforms, and database systems tailored to client needs.',
    details: [
      'Interactive web mapping applications',
      'Real-time dashboards and monitoring systems',
      'Spatial database design and management (PostgreSQL/PostGIS)',
      'Mobile data collection applications',
      'Cloud-based geospatial platforms',
      'API development and integration',
      'Automated reporting and analytics tools',
      'Enterprise GIS solutions'
    ]
  },
  {
    icon: GraduationCap,
    title: 'Capacity Building & Training',
    shortDesc: 'Professional training and institutional strengthening',
    fullDesc: 'Comprehensive training programs and capacity development to empower organizations with geospatial skills.',
    details: [
      'GIS and remote sensing training workshops',
      'Customized software training (ArcGIS, QGIS, Google Earth Engine)',
      'GHG inventory compilation training',
      'Climate reporting and MRV systems training',
      'Field data collection protocols and standards',
      'Institutional capacity assessments',
      'Training of trainers (ToT) programs',
      'Documentation and knowledge products',
      'Ongoing technical support and mentorship'
    ]
  },
  {
    icon: TreePine,
    title: 'Environmental Assessment & Management',
    shortDesc: 'ESIA, GHG inventories, and environmental compliance',
    fullDesc: 'Comprehensive environmental assessment services ensuring regulatory compliance and sustainable development.',
    details: [
      'Environmental and Social Impact Assessments (ESIA)',
      'Strategic Environmental Assessments (SEA)',
      'Greenhouse Gas (GHG) inventories (IPCC Tier 1, 2, 3)',
      'Carbon footprint assessments',
      'Climate risk and vulnerability assessments',
      'Environmental management plans',
      'Mitigation and monitoring plans',
      'Environmental audit and due diligence',
      'Biodiversity offset and conservation planning'
    ]
  },
  {
    icon: BarChart3,
    title: 'Planning, Analytics & Decision Support',
    shortDesc: 'Feasibility studies, suitability analysis, and scenario modeling',
    fullDesc: 'Data-driven planning and analytics services to support informed decision-making and strategic planning.',
    details: [
      'Feasibility studies and pre-investment analysis',
      'Site suitability and carrying capacity assessments',
      'Scenario modeling and predictive analytics',
      'Multi-criteria decision analysis (MCDA)',
      'Cost-benefit and economic analysis',
      'Risk assessment and management planning',
      'Policy and strategy development support',
      'Monitoring, evaluation, and learning (MEL) frameworks',
      'Evidence-based decision support systems'
    ]
  }
];

const microList = [
  'Remote sensing & GIS',
  'Field surveys & validation',
  'Web maps & dashboards',
  'Training & capacity building',
  'Climate modeling & reporting',
  'Landscape restoration',
  'Land information systems',
  'Environmental assessment',
  'Planning & analytics'
];

export default function CapabilitiesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const topLineRef = useRef<HTMLDivElement>(null);
  const capItemsRef = useRef<(HTMLDivElement | null)[]>([]);
  
  const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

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

      // Capability cards animation
      capItemsRef.current.forEach((item, i) => {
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
      id="capabilities"
      className="section-flowing z-20 bg-geo-sky py-20"
    >
      {/* Background Image */}
      <div className="absolute inset-0 w-full h-full">
        <img
          src="/capabilities_terrain_coast.jpg"
          alt="Aerial terrain"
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
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8 mb-12">
          <div>
            <h2
              ref={h2Ref}
              className="font-heading heading-2 text-geo-navy mb-4 will-change-transform"
            >
              Capabilities
            </h2>
            <p className="body-text text-geo-slate max-w-xl">
              We turn complex spatial and environmental data into clear decisions—across climate action, landscape restoration, and sustainable development.
            </p>
          </div>

          {/* Right Micro List */}
          <div className="lg:text-right">
            <div className="micro-text text-geo-slate mb-4">Our Services</div>
            <ul className="space-y-2">
              {microList.map((item) => (
                <li key={item} className="text-geo-navy text-sm font-medium">
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Capability Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {capabilities.map((cap, i) => (
            <div
              key={cap.title}
              ref={el => { capItemsRef.current[i] = el; }}
              className="bg-white/90 backdrop-blur-sm rounded-xl p-5 shadow-card hover:shadow-card-hover transition-all cursor-pointer will-change-transform"
              onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-geo-blue/10 flex items-center justify-center">
                  <cap.icon className="w-6 h-6 text-geo-blue" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-semibold text-geo-navy">{cap.title}</h3>
                    {expandedIndex === i ? (
                      <ChevronUp className="w-4 h-4 text-geo-slate flex-shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-geo-slate flex-shrink-0" />
                    )}
                  </div>
                  <p className="text-geo-slate text-sm mt-1">{cap.shortDesc}</p>
                  
                  {/* Expanded Details */}
                  {expandedIndex === i && (
                    <div className="mt-4 pt-4 border-t border-geo-navy/10">
                      <p className="text-geo-slate text-sm mb-3">{cap.fullDesc}</p>
                      <ul className="space-y-2">
                        {cap.details.map((detail, idx) => (
                          <li key={idx} className="text-geo-navy text-sm flex items-start gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-geo-blue mt-2 flex-shrink-0" />
                            <span>{detail}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
