import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Star, HandHeart, Globe } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const values = [
  { label: 'Client excellence', icon: Star },
  { label: 'Diverse partnerships', icon: Globe },
  { label: 'Giving back', icon: HandHeart },
];

export default function MissionSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const topLineRef = useRef<HTMLDivElement>(null);
  const bottomLineRef = useRef<HTMLDivElement>(null);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const missionRef = useRef<HTMLParagraphElement>(null);
  const valuePillsRef = useRef<(HTMLDivElement | null)[]>([]);
  const microRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=120%',
          pin: true,
          scrub: 0.6,
        }
      });

      // Phase 1 - ENTRANCE (0%–30%)
      scrollTl.fromTo(h2Ref.current,
        { x: '-50vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0
      );

      scrollTl.fromTo(missionRef.current,
        { x: '-60vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.05
      );

      valuePillsRef.current.forEach((pill, i) => {
        if (pill) {
          scrollTl.fromTo(pill,
            { y: '40vh', opacity: 0 },
            { y: 0, opacity: 1, ease: 'none' },
            0.1 + i * 0.03
          );
        }
      });

      scrollTl.fromTo(microRef.current,
        { x: '30vw', opacity: 0 },
        { x: 0, opacity: 1, ease: 'none' },
        0.15
      );

      scrollTl.fromTo([topLineRef.current, bottomLineRef.current],
        { scaleX: 0 },
        { scaleX: 1, ease: 'none', stagger: 0.02 },
        0
      );

      // Phase 3 - EXIT (70%–100%)
      scrollTl.fromTo(missionRef.current,
        { y: 0, opacity: 1 },
        { y: '-18vh', opacity: 0, ease: 'power2.in' },
        0.70
      );

      valuePillsRef.current.forEach((pill) => {
        if (pill) {
          scrollTl.fromTo(pill,
            { y: 0, opacity: 1 },
            { y: '10vh', opacity: 0, ease: 'power2.in' },
            0.72
          );
        }
      });

      scrollTl.fromTo(h2Ref.current,
        { opacity: 1 },
        { opacity: 0, ease: 'power2.in' },
        0.75
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="mission"
      className="section-pinned z-60 flex items-center justify-center"
      style={{ backgroundColor: '#E9E3D7' }}
    >
      {/* Background Texture */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full opacity-25"
      >
        <img
          src="/presence_farmland_aerial.jpg"
          alt="Background texture"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-geo-sand/80" />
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
          Mission & Values
        </h2>

        {/* Mission Statement */}
        <p
          ref={missionRef}
          className="absolute font-heading text-2xl lg:text-4xl font-semibold text-geo-navy leading-tight will-change-transform"
          style={{ left: '6vw', top: '30vh', width: '62vw', lineHeight: 1.3 }}
        >
          To offer cutting-edge geospatial solutions that protect ecosystems, strengthen communities, and improve livelihoods.
        </p>

        {/* Value Pills */}
        <div
          className="absolute flex flex-wrap gap-4"
          style={{ left: '6vw', top: '62vh' }}
        >
          {values.map((value, i) => (
            <div
              key={value.label}
              ref={el => { valuePillsRef.current[i] = el; }}
              className="inline-flex items-center gap-3 px-5 py-3 bg-white/80 backdrop-blur-sm rounded-pill border border-geo-navy/10 will-change-transform"
            >
              <value.icon className="w-4 h-4 text-geo-blue" />
              <span className="font-medium text-geo-navy text-sm">{value.label}</span>
            </div>
          ))}
        </div>

        {/* Right Micro Text */}
        <div
          ref={microRef}
          className="absolute micro-text text-geo-slate text-right will-change-transform"
          style={{ right: '6vw', top: '62vh' }}
        >
          We work where data meets impact.
        </div>
      </div>
    </section>
  );
}
