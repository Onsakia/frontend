import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building, Users, Award } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function TeamSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const topLineRef = useRef<HTMLDivElement>(null);
  const bottomLineRef = useRef<HTMLDivElement>(null);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const textBlockRef = useRef<HTMLDivElement>(null);
  const imageCardRef = useRef<HTMLDivElement>(null);
  const microRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=125%',
          pin: true,
          scrub: 0.6,
        }
      });

      // Phase 1 - ENTRANCE (0%–30%)
      scrollTl.fromTo(textBlockRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(imageCardRef.current,
        { x: '60vw', opacity: 0, scale: 0.98 },
        { x: 0, opacity: 1, scale: 1, ease: 'none' },
        0.05
      );

      scrollTl.fromTo(h2Ref.current,
        { y: '-20vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(microRef.current,
        { y: '12vh', opacity: 0 },
        { y: 0, opacity: 1, ease: 'none' },
        0.1
      );

      scrollTl.fromTo([topLineRef.current, bottomLineRef.current],
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', stagger: 0.02 },
        0
      );

      // Phase 3 - EXIT (70%–100%)
      scrollTl.fromTo(textBlockRef.current,
        { x: 0, opacity: 1 },
        { x: '-30vw', opacity: 0, ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo(imageCardRef.current,
        { x: 0, opacity: 1 },
        { x: '30vw', opacity: 0, ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo([topLineRef.current, bottomLineRef.current],
        { scaleX: 1, opacity: 0.22 },
        { scaleX: 0.3, opacity: 0, ease: 'power2.in' },
        0.75
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="how-we-work"
      className="section-pinned z-70 flex items-center justify-center"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full"
      >
        <img
          src="/capabilities_terrain_coast.jpg"
          alt="Aerial landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-geo-sky/85 via-geo-sky/50 to-transparent" />
      </div>

      {/* Top Hairline */}
      <div
        ref={topLineRef}
        className="absolute hairline will-change-transform"
        style={{ left: '6vw', top: '10vh', width: '88vw', transformOrigin: 'center' }}
      />

      {/* Bottom Hairline */}
      <div
        ref={bottomLineRef}
        className="absolute hairline will-change-transform"
        style={{ left: '6vw', bottom: '10vh', width: '88vw', transformOrigin: 'center' }}
      />

      {/* Content */}
      <div className="absolute inset-0" style={{ padding: '10vh 6vw' }}>
        {/* H2 */}
        <h2
          ref={h2Ref}
          className="absolute font-heading heading-2 text-geo-navy will-change-transform"
          style={{ left: '6vw', top: '14vh' }}
        >
          How We Work
        </h2>

        {/* Left Text Block */}
        <div
          ref={textBlockRef}
          className="absolute space-y-6 will-change-transform"
          style={{ left: '6vw', top: '28vh', width: '38vw' }}
        >
          <p className="body-text text-geo-slate leading-relaxed">
            A global delivery model. Local expertise. Seasoned professionals across GIS, remote sensing, and environmental science.
          </p>
          
          <div className="space-y-4 pt-4">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-geo-blue/10 flex items-center justify-center">
                <Users className="w-5 h-5 text-geo-blue" />
              </div>
              <div>
                <h3 className="font-semibold text-geo-navy text-sm">Expert Team</h3>
                <p className="text-geo-slate text-xs mt-1">GIS specialists, remote sensing experts, and environmental scientists with decades of combined experience.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-geo-blue/10 flex items-center justify-center">
                <Building className="w-5 h-5 text-geo-blue" />
              </div>
              <div>
                <h3 className="font-semibold text-geo-navy text-sm">Global Delivery</h3>
                <p className="text-geo-slate text-xs mt-1">Regional offices across East and Southern Africa with local knowledge and international standards.</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-geo-blue/10 flex items-center justify-center">
                <Award className="w-5 h-5 text-geo-blue" />
              </div>
              <div>
                <h3 className="font-semibold text-geo-navy text-sm">Quality Assurance</h3>
                <p className="text-geo-slate text-xs mt-1">Rigorous QA/QC processes ensuring accurate, reliable, and actionable deliverables.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right Image Card */}
        <div
          ref={imageCardRef}
          className="absolute rounded-2xl shadow-card overflow-hidden will-change-transform"
          style={{ left: '50vw', top: '24vh', width: '44vw', height: '52vh' }}
        >
          <img
            src="/team_field_photo.jpg"
            alt="Team in the field"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Bottom Micro Line */}
        <div
          ref={microRef}
          className="absolute micro-text text-geo-slate will-change-transform"
          style={{ left: '6vw', bottom: '12vh' }}
        >
          Partners: governments, NGOs, and private developers
        </div>
      </div>
    </section>
  );
}
