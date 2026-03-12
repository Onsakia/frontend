import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ExternalLink } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const projects = [
  {
    title: 'Second National Communication',
    location: 'Addis Ababa, Ethiopia',
    client: 'UNDP Ethiopia',
    value: '$336,000',
    duration: '12 months',
    description: 'Capacity building on GHG Inventory compilation and development of Ethiopia\'s Second National Communication to the UNFCCC, including Energy, IPPU, Agriculture, LULUCF, and Waste sectors with QA/QC and uncertainty analysis.',
    image: '/project_rail_corridor.jpg',
    side: 'left'
  },
  {
    title: 'Greenhouse Gas Inventory',
    location: 'Mogadishu, Somalia',
    client: 'UNDP Somalia',
    value: '$281,750',
    duration: '12 months',
    description: 'Development of GHG Inventory and First National Communication for Somalia to the UNFCCC, covering Energy, Industrial Processes, Agriculture, Land Use, and Waste sectors.',
    image: '/project_rail_corridor.jpg',
    side: 'right'
  },
  {
    title: 'Land Information System',
    location: 'Nakuru County, Kenya',
    client: 'County Government of Nakuru',
    value: '$333,000',
    duration: '24 months',
    description: 'Comprehensive LIMS development including capacity needs assessment, business process review, and pilot implementation for Nakuru and Naivasha municipalities.',
    image: '/project_land_parcels.jpg',
    side: 'left'
  },
  {
    title: 'Biodiversity Information System',
    location: 'Swaziland',
    client: 'UNDP',
    value: '$32,000',
    duration: '8 months',
    description: 'GIS-based knowledge platform for protected areas and biodiversity conservation, supporting systematic mapping and global reporting requirements.',
    image: '/project_biodiversity.jpg',
    side: 'right'
  },
  {
    title: 'Solar Site Suitability Analysis',
    location: 'Nationwide, Kenya',
    client: 'GeoMeasure Surveyors',
    value: 'Available on request',
    duration: '2 months',
    description: 'Identification of potential areas for solar power harvesting using GIS, satellite imagery, and remote sensing analysis across the country.',
    image: '/project_solar_farm.jpg',
    side: 'left'
  },
  {
    title: 'Tourism Mapping',
    location: 'Nandi & Machakos Counties, Kenya',
    client: 'County Governments',
    value: 'Available on request',
    duration: '4 months',
    description: 'Feasibility study, mapping, and inventory of tourism sites with interactive web interfaces and marketing materials.',
    image: '/project_tourism.jpg',
    side: 'right'
  }
];

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const topLineRef = useRef<HTMLDivElement>(null);
  const projectCardsRef = useRef<(HTMLDivElement | null)[]>([]);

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

      // Project cards animation
      projectCardsRef.current.forEach((card) => {
        if (card) {
          const isLeft = card.dataset.side === 'left';
          gsap.fromTo(card,
            { x: isLeft ? '-6vw' : '6vw', opacity: 0, scale: 0.98 },
            {
              x: 0,
              opacity: 1,
              scale: 1,
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
                end: 'top 55%',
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
      id="projects"
      className="section-flowing z-50 bg-geo-sky py-20"
    >
      {/* Top Hairline */}
      <div
        ref={topLineRef}
        className="absolute hairline will-change-transform"
        style={{ left: '6vw', top: '8vh', width: '88vw', transformOrigin: 'left' }}
      />

      <div className="px-[6vw]">
        {/* H2 */}
        <h2
          ref={h2Ref}
          className="font-heading heading-2 text-geo-navy mb-16 will-change-transform"
        >
          Selected Projects
        </h2>

        {/* Project Cards */}
        <div className="space-y-20">
          {projects.map((project, i) => (
            <div
              key={project.title}
              ref={el => { projectCardsRef.current[i] = el; }}
              data-side={project.side}
              className={`flex flex-col ${project.side === 'right' ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-12 items-center will-change-transform`}
            >
              {/* Image */}
              <div className="w-full lg:w-1/2">
                <div className="relative rounded-2xl overflow-hidden shadow-card group">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full aspect-[16/10] object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-geo-navy/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
              </div>

              {/* Content */}
              <div className="w-full lg:w-1/2 space-y-4">
                <div className="flex items-center gap-3">
                  <span className="micro-text text-geo-blue">{project.location}</span>
                  <span className="w-1 h-1 rounded-full bg-geo-slate/40" />
                  <span className="micro-text text-geo-slate">{project.duration}</span>
                </div>
                
                <h3 className="font-heading text-2xl lg:text-3xl font-bold text-geo-navy">
                  {project.title}
                </h3>
                
                <p className="body-text text-geo-slate">
                  {project.description}
                </p>
                
                <div className="flex items-center gap-4 pt-2">
                  <div className="text-sm">
                    <span className="text-geo-slate">Client: </span>
                    <span className="font-medium text-geo-navy">{project.client}</span>
                  </div>
                  <span className="w-1 h-1 rounded-full bg-geo-slate/40" />
                  <div className="text-sm">
                    <span className="text-geo-slate">Value: </span>
                    <span className="font-medium text-geo-navy">{project.value}</span>
                  </div>
                </div>

                <button className="inline-flex items-center gap-2 text-geo-blue font-medium text-sm hover:underline underline-offset-4 pt-2">
                  View case study
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-20 text-center">
          <a
            href="#contact"
            className="inline-flex items-center gap-3 px-6 py-3 border border-geo-navy/20 text-geo-navy rounded-pill font-medium text-sm hover:bg-geo-navy hover:text-white transition-colors"
          >
            Request full portfolio
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
}
