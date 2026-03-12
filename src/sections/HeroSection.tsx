import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, ChevronDown } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLDivElement>(null);
  const topLineRef = useRef<HTMLDivElement>(null);
  const bottomLineRef = useRef<HTMLDivElement>(null);
  const h1Line1Ref = useRef<HTMLDivElement>(null);
  const h1Line2Ref = useRef<HTMLDivElement>(null);
  const subheadRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const secondaryRef = useRef<HTMLAnchorElement>(null);
  const microTopRef = useRef<HTMLDivElement>(null);
  const microBottomRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Auto-play entrance animation (on page load)
      const loadTl = gsap.timeline({ defaults: { ease: 'power2.out' } });

      // Background fade in + scale
      loadTl.fromTo(bgRef.current,
        { opacity: 0, scale: 1.06 },
        { opacity: 1, scale: 1, duration: 1.1 }
      );

      // Hairlines scale in
      loadTl.fromTo([topLineRef.current, bottomLineRef.current],
        { scaleX: 0 },
        { scaleX: 1, duration: 0.6, stagger: 0.08, transformOrigin: 'center' },
        '-=0.6'
      );

      // H1 lines
      loadTl.fromTo([h1Line1Ref.current, h1Line2Ref.current],
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.12 },
        '-=0.4'
      );

      // Subheadline + CTAs
      loadTl.fromTo([subheadRef.current, ctaRef.current, secondaryRef.current],
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, stagger: 0.08 },
        '-=0.3'
      );

      // Micro labels
      loadTl.fromTo([microTopRef.current, microBottomRef.current],
        { opacity: 0 },
        { opacity: 1, duration: 0.5 },
        '-=0.2'
      );

      // Scroll-driven exit animation (pinned)
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.set([h1Line1Ref.current, h1Line2Ref.current, subheadRef.current, ctaRef.current, secondaryRef.current], {
              x: 0, opacity: 1
            });
            gsap.set([microTopRef.current, microBottomRef.current], { x: 0, opacity: 1 });
            gsap.set([topLineRef.current, bottomLineRef.current], { scaleX: 1, opacity: 0.22 });
            gsap.set(bgRef.current, { scale: 1, y: 0 });
          }
        }
      });

      // Phase 1 (0-30%): Hold - no additional entrance (load animation already done)
      // Phase 2 (30-70%): Settle - static
      // Phase 3 (70-100%): Exit

      // Exit animations
      scrollTl.fromTo([h1Line1Ref.current, h1Line2Ref.current, subheadRef.current, ctaRef.current, secondaryRef.current],
        { x: 0, opacity: 1 },
        { x: '-40vw', opacity: 0, ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo([microTopRef.current, microBottomRef.current],
        { x: 0, opacity: 1 },
        { x: '12vw', opacity: 0, ease: 'power2.in' },
        0.70
      );

      scrollTl.fromTo([topLineRef.current, bottomLineRef.current],
        { scaleX: 1, opacity: 0.22 },
        { scaleX: 0.2, opacity: 0, ease: 'power2.in' },
        0.75
      );

      scrollTl.fromTo(bgRef.current,
        { scale: 1, y: 0 },
        { scale: 1.08, y: '-6vh', ease: 'power2.in' },
        0.70
      );

    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="section-pinned z-10 flex items-center justify-center"
    >
      {/* Background Image */}
      <div
        ref={bgRef}
        className="absolute inset-0 w-full h-full will-change-transform"
        style={{ opacity: 0 }}
      >
        <img
          src="/hero_panorama_aerial.jpg"
          alt="Aerial landscape"
          className="w-full h-full object-cover"
        />
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-geo-sky/80 via-geo-sky/40 to-transparent" />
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

      {/* Content Container */}
      <div className="absolute inset-0 flex flex-col justify-center" style={{ padding: '10vh 6vw' }}>
        {/* H1 - Two Lines */}
        <div className="mb-6" style={{ maxWidth: '62vw' }}>
          <h1 className="font-heading heading-1 text-geo-navy leading-tight">
            <div ref={h1Line1Ref} className="will-change-transform">Mapping what matters.</div>
            <div ref={h1Line2Ref} className="will-change-transform">Building resilient futures.</div>
          </h1>
        </div>

        {/* Subheadline */}
        <p
          ref={subheadRef}
          className="body-text text-geo-slate max-w-lg mb-8 will-change-transform"
          style={{ width: '40vw' }}
        >
          Geospatial intelligence and environmental solutions for governments, enterprises, and communities across Africa.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row gap-4">
          <div ref={ctaRef} className="will-change-transform">
            <a
              href="#capabilities"
              className="inline-flex items-center gap-3 px-6 py-3 bg-geo-blue text-white rounded-pill font-medium text-sm hover:bg-geo-blue/90 transition-colors"
            >
              Explore capabilities
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <a
            ref={secondaryRef}
            href="#projects"
            className="inline-flex items-center text-geo-navy font-medium text-sm underline underline-offset-4 hover:text-geo-blue transition-colors will-change-transform py-3"
          >
            View projects
          </a>
        </div>

        {/* Micro Labels - positioned absolutely */}
        <div className="absolute inset-0 pointer-events-none" style={{ padding: '10vh 6vw' }}>
          {/* Micro Label - Top Right */}
          <div
            ref={microTopRef}
            className="absolute micro-text text-geo-slate text-right will-change-transform"
            style={{ right: '0', top: '2vh' }}
          >
            Geo-Envi Solutions International
          </div>

          {/* Micro Label - Bottom Right */}
          <div
            ref={microBottomRef}
            className="absolute micro-text text-geo-slate text-right will-change-transform"
            style={{ right: '0', bottom: '2vh' }}
          >
            Headquarters: Nairobi, Kenya
          </div>
        </div>
      </div>

      {/* Scroll Hint */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-geo-slate/60">
        <span className="micro-text">Scroll</span>
        <ChevronDown className="w-4 h-4 animate-bounce" />
      </div>
    </section>
  );
}
