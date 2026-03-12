import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram, ArrowUpRight } from 'lucide-react';

const footerLinks = {
  company: [
    { label: 'About Us', href: '#team' },
    { label: 'Our Team', href: '#team' },
    { label: 'Clients', href: '#clients' },
    { label: 'Careers', href: '#contact' },
  ],
  services: [
    { label: 'GIS & Remote Sensing', href: '#capabilities' },
    { label: 'Climate Change Modeling', href: '#capabilities' },
    { label: 'Landscape Restoration', href: '#capabilities' },
    { label: 'Environmental Assessment', href: '#capabilities' },
  ],
  projects: [
    { label: 'Project Map', href: '#project-map' },
    { label: 'Case Studies', href: '#projects' },
    { label: 'Sectors', href: '#sectors' },
  ],
};

const socialLinks = [
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Facebook, href: '#', label: 'Facebook' },
  { icon: Instagram, href: '#', label: 'Instagram' },
];

export default function Footer() {
  return (
    <footer className="bg-geo-navy text-white">
      {/* Main Footer */}
      <div className="px-[6vw] py-16 lg:py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
          
          {/* Company Info */}
          <div className="lg:col-span-4 space-y-6">
            <div className="flex items-center gap-3">
              <img 
                src="/logo.png" 
                alt="Geo-Envi Logo" 
                className="h-12 w-auto"
              />
              <div>
                <span className="font-heading font-bold text-xl">Geo-Envi</span>
                <span className="block text-sm text-white/60">Solutions International</span>
              </div>
            </div>
            
            <p className="text-white/70 text-sm leading-relaxed max-w-sm">
              Geospatial intelligence and environmental solutions for governments, enterprises, and communities across Africa. Mapping what matters, building resilient futures.
            </p>

            {/* Contact Info */}
            <div className="space-y-3">
              <a 
                href="mailto:info@geoenvi.co.ke" 
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors text-sm"
              >
                <Mail className="w-4 h-4" />
                info@geoenvi.co.ke
              </a>
              <a 
                href="tel:+254720000000" 
                className="flex items-center gap-3 text-white/70 hover:text-white transition-colors text-sm"
              >
                <Phone className="w-4 h-4" />
                +254 720 000 000
              </a>
              <div className="flex items-start gap-3 text-white/70 text-sm">
                <MapPin className="w-4 h-4 mt-0.5" />
                <span>Nairobi, Kenya<br />IGAD & SADC Regions</span>
              </div>
            </div>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
            {/* Company */}
            <div>
              <h4 className="font-semibold text-sm mb-4 text-white/90">Company</h4>
              <ul className="space-y-3">
                {footerLinks.company.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href}
                      className="text-white/60 hover:text-white transition-colors text-sm flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-sm mb-4 text-white/90">Services</h4>
              <ul className="space-y-3">
                {footerLinks.services.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href}
                      className="text-white/60 hover:text-white transition-colors text-sm flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Projects */}
            <div>
              <h4 className="font-semibold text-sm mb-4 text-white/90">Projects</h4>
              <ul className="space-y-3">
                {footerLinks.projects.map((link) => (
                  <li key={link.label}>
                    <a 
                      href={link.href}
                      className="text-white/60 hover:text-white transition-colors text-sm flex items-center gap-1 group"
                    >
                      {link.label}
                      <ArrowUpRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Newsletter & Social */}
          <div className="lg:col-span-2 space-y-6">
            <div>
              <h4 className="font-semibold text-sm mb-4 text-white/90">Stay Updated</h4>
              <p className="text-white/60 text-sm mb-4">
                Subscribe to our newsletter for updates on projects and insights.
              </p>
              <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 px-4 py-2 bg-white/10 border border-white/20 rounded-lg text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-geo-blue transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-geo-blue hover:bg-geo-blue/90 rounded-lg text-sm font-medium transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>

            {/* Social Links */}
            <div>
              <h4 className="font-semibold text-sm mb-4 text-white/90">Follow Us</h4>
              <div className="flex gap-2">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    aria-label={social.label}
                    className="w-10 h-10 rounded-lg bg-white/10 hover:bg-geo-blue flex items-center justify-center transition-colors"
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="px-[6vw] py-6 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-white/50 text-sm">
            © {new Date().getFullYear()} Geo-Envi Solutions International. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">
              Terms of Service
            </a>
            <a href="#" className="text-white/50 hover:text-white text-sm transition-colors">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
