import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, Phone, MapPin, Send, Linkedin, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';

gsap.registerPlugin(ScrollTrigger);

export default function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const topLineRef = useRef<HTMLDivElement>(null);
  const contactBlockRef = useRef<HTMLDivElement>(null);
  const formCardRef = useRef<HTMLDivElement>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    organization: '',
    email: '',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // H2 animation
      gsap.fromTo(h2Ref.current,
        { y: 18, opacity: 0 },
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

      // Contact block animation
      gsap.fromTo(contactBlockRef.current,
        { x: '-6vw', opacity: 0 },
        {
          x: 0,
          opacity: 1,
          scrollTrigger: {
            trigger: contactBlockRef.current,
            start: 'top 85%',
            end: 'top 55%',
            scrub: true,
          }
        }
      );

      // Form card animation
      gsap.fromTo(formCardRef.current,
        { x: '6vw', opacity: 0, scale: 0.98 },
        {
          x: 0,
          opacity: 1,
          scale: 1,
          scrollTrigger: {
            trigger: formCardRef.current,
            start: 'top 85%',
            end: 'top 55%',
            scrub: true,
          }
        }
      );

    }, section);

    return () => ctx.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section
      ref={sectionRef}
      id="contact"
      className="section-flowing z-80 bg-geo-sky py-20"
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
          Start a Project
        </h2>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16">
          {/* Contact Block */}
          <div
            ref={contactBlockRef}
            className="space-y-8 will-change-transform"
          >
            <p className="body-text text-geo-slate max-w-md">
              Ready to transform your spatial data into actionable insights? Get in touch with our team.
            </p>

            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-geo-blue/10 flex items-center justify-center">
                  <Mail className="w-5 h-5 text-geo-blue" />
                </div>
                <div>
                  <div className="micro-text text-geo-slate mb-1">Email</div>
                  <a href="mailto:info@geoenvi.co.ke" className="font-medium text-geo-navy hover:text-geo-blue transition-colors">
                    info@geoenvi.co.ke
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-geo-blue/10 flex items-center justify-center">
                  <Phone className="w-5 h-5 text-geo-blue" />
                </div>
                <div>
                  <div className="micro-text text-geo-slate mb-1">Phone</div>
                  <a href="tel:+254720000000" className="font-medium text-geo-navy hover:text-geo-blue transition-colors">
                    +254 720 000 000
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-geo-blue/10 flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-geo-blue" />
                </div>
                <div>
                  <div className="micro-text text-geo-slate mb-1">Headquarters</div>
                  <span className="font-medium text-geo-navy">
                    Nairobi, Kenya
                  </span>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="pt-6">
              <div className="micro-text text-geo-slate mb-4">Follow Us</div>
              <div className="flex gap-3">
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-geo-navy/5 flex items-center justify-center hover:bg-geo-blue hover:text-white transition-colors"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
                <a
                  href="#"
                  className="w-10 h-10 rounded-lg bg-geo-navy/5 flex items-center justify-center hover:bg-geo-blue hover:text-white transition-colors"
                >
                  <Twitter className="w-5 h-5" />
                </a>
              </div>
            </div>
          </div>

          {/* Form Card */}
          <div
            ref={formCardRef}
            className="bg-white rounded-2xl shadow-card p-8 will-change-transform"
          >
            {submitted ? (
              <div className="h-full flex flex-col items-center justify-center text-center py-12">
                <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mb-4">
                  <Send className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="font-heading text-xl font-bold text-geo-navy mb-2">Message Sent!</h3>
                <p className="text-geo-slate">We&apos;ll get back to you within 24 hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name" className="text-geo-navy">Name</Label>
                    <Input
                      id="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="border-geo-navy/10 focus:border-geo-blue focus:ring-geo-blue"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="organization" className="text-geo-navy">Organization</Label>
                    <Input
                      id="organization"
                      placeholder="Company/Organization"
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      className="border-geo-navy/10 focus:border-geo-blue focus:ring-geo-blue"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email" className="text-geo-navy">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="border-geo-navy/10 focus:border-geo-blue focus:ring-geo-blue"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message" className="text-geo-navy">Message</Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us about your project..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="border-geo-navy/10 focus:border-geo-blue focus:ring-geo-blue min-h-[120px]"
                    required
                  />
                </div>

                <Button
                  type="submit"
                  className="w-full bg-geo-blue hover:bg-geo-blue/90 text-white rounded-pill"
                >
                  Send Inquiry
                  <Send className="w-4 h-4 ml-2" />
                </Button>
              </form>
            )}
          </div>
        </div>
      </div>

    </section>
  );
}
