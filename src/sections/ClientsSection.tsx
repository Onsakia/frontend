import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Building2, Globe, ExternalLink, MapPin, Handshake, TrendingUp } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';

gsap.registerPlugin(ScrollTrigger);

// Client interface
interface Client {
  id: number;
  name: string;
  short_name?: string;
  client_type: string;
  client_type_display: string;
  website?: string;
  city?: string;
  country?: string;
  description?: string;
  logo_url?: string;
  projects_count: number;
  is_featured: boolean;
}

// Sample clients data (would come from API)
const sampleClients: Client[] = [
  {
    id: 1,
    name: 'United Nations Development Programme',
    short_name: 'UNDP',
    client_type: 'international',
    client_type_display: 'International Organization',
    website: 'https://www.undp.org',
    city: 'Nairobi',
    country: 'Kenya',
    description: 'The United Nations Development Programme is the global development network of the United Nations.',
    projects_count: 8,
    is_featured: true,
  },
  {
    id: 2,
    name: 'County Government of Nakuru',
    short_name: 'Nakuru County',
    client_type: 'government',
    client_type_display: 'Government',
    city: 'Nakuru',
    country: 'Kenya',
    description: 'County government responsible for land administration and development planning.',
    projects_count: 3,
    is_featured: true,
  },
  {
    id: 3,
    name: 'County Government of Nyamira',
    short_name: 'Nyamira County',
    client_type: 'government',
    client_type_display: 'Government',
    city: 'Nyamira',
    country: 'Kenya',
    description: 'County government focused on GIS capacity development and land resource management.',
    projects_count: 2,
    is_featured: false,
  },
  {
    id: 4,
    name: 'Nandi County Government',
    short_name: 'Nandi County',
    client_type: 'government',
    client_type_display: 'Government',
    city: 'Kapsabet',
    country: 'Kenya',
    description: 'County government with focus on tourism development and mapping.',
    projects_count: 2,
    is_featured: false,
  },
  {
    id: 5,
    name: 'Machakos County Government',
    short_name: 'Machakos County',
    client_type: 'government',
    client_type_display: 'Government',
    city: 'Machakos',
    country: 'Kenya',
    description: 'County government focused on tourism site mapping and development.',
    projects_count: 1,
    is_featured: false,
  },
  {
    id: 6,
    name: 'Pöyry Infra AG',
    short_name: 'Pöyry',
    client_type: 'private',
    client_type_display: 'Private Sector',
    website: 'https://www.poyry.com',
    city: 'Zurich',
    country: 'Switzerland',
    description: 'International consulting and engineering company specializing in infrastructure projects.',
    projects_count: 1,
    is_featured: true,
  },
  {
    id: 7,
    name: 'SERVIR Africa',
    short_name: 'SERVIR',
    client_type: 'international',
    client_type_display: 'International Organization',
    website: 'https://servirglobal.net',
    city: 'Nairobi',
    country: 'Kenya',
    description: ' joint initiative between NASA and USAID that provides satellite-based Earth observation data and science applications.',
    projects_count: 1,
    is_featured: true,
  },
  {
    id: 8,
    name: 'World Savings Bank Institute',
    short_name: 'WSBI',
    client_type: 'international',
    client_type_display: 'International Organization',
    website: 'https://www.wsbi-esbg.org',
    city: 'Brussels',
    country: 'Belgium',
    description: 'International banking association focused on financial inclusion.',
    projects_count: 1,
    is_featured: false,
  },
  {
    id: 9,
    name: 'GeoMeasure Surveyors',
    short_name: 'GeoMeasure',
    client_type: 'private',
    client_type_display: 'Private Sector',
    city: 'Nairobi',
    country: 'Kenya',
    description: 'Professional surveying and geospatial services company.',
    projects_count: 1,
    is_featured: false,
  },
  {
    id: 10,
    name: 'Low Emission Capacity Building Programme',
    short_name: 'LECB-K',
    client_type: 'government',
    client_type_display: 'Government',
    city: 'Nairobi',
    country: 'Kenya',
    description: 'Programme under the Ministry of Environment with support from UNDP and EU.',
    projects_count: 1,
    is_featured: false,
  },
];

// Client type colors
const typeColors: Record<string, string> = {
  government: 'bg-blue-500',
  ngo: 'bg-green-500',
  private: 'bg-purple-500',
  international: 'bg-amber-500',
  academic: 'bg-cyan-500',
  other: 'bg-gray-500',
};

const typeIcons: Record<string, React.ElementType> = {
  government: Building2,
  ngo: Handshake,
  private: TrendingUp,
  international: Globe,
  academic: Building2,
  other: Building2,
};

export default function ClientsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const topLineRef = useRef<HTMLDivElement>(null);
  const clientsGridRef = useRef<HTMLDivElement>(null);
  
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [filterType, setFilterType] = useState<string | null>(null);

  // Get unique client types
  const clientTypes = [...new Set(sampleClients.map(c => c.client_type))];
  
  // Filter clients
  const filteredClients = filterType
    ? sampleClients.filter(c => c.client_type === filterType)
    : sampleClients;

  // Calculate stats
  const totalProjects = sampleClients.reduce((sum, c) => sum + c.projects_count, 0);

  // Scroll animations
  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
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

      // Client cards animation
      const cards = clientsGridRef.current?.querySelectorAll('.client-card');
      if (cards) {
        cards.forEach((card, i) => {
          gsap.fromTo(card,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              delay: i * 0.03,
              scrollTrigger: {
                trigger: card,
                start: 'top 90%',
                end: 'top 70%',
                scrub: true,
              }
            }
          );
        });
      }
    }, section);

    return () => ctx.revert();
  }, [filteredClients]);

  return (
    <section
      ref={sectionRef}
      id="clients"
      className="section-flowing z-[58] bg-white py-20"
    >
      {/* Top Hairline */}
      <div
        ref={topLineRef}
        className="absolute hairline will-change-transform"
        style={{ left: '6vw', top: '8vh', width: '88vw', transformOrigin: 'left' }}
      />

      <div className="px-[6vw]">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
          <div>
            <h2
              ref={h2Ref}
              className="font-heading heading-2 text-geo-navy mb-2 will-change-transform"
            >
              Our Clients
            </h2>
            <p className="body-text text-geo-slate max-w-lg">
              We work with governments, international organizations, and private sector clients across Africa and beyond.
            </p>
          </div>

          {/* Client Type Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilterType(null)}
              className={`px-4 py-2 rounded-pill text-sm font-medium transition-colors ${
                filterType === null
                  ? 'bg-geo-blue text-white'
                  : 'bg-geo-sky text-geo-navy hover:bg-geo-blue/10'
              }`}
            >
              All
            </button>
            {clientTypes.map((type) => {
              const client = sampleClients.find(c => c.client_type === type);
              const Icon = typeIcons[type] || Building2;
              return (
                <button
                  key={type}
                  onClick={() => setFilterType(type)}
                  className={`px-4 py-2 rounded-pill text-sm font-medium transition-colors flex items-center gap-2 ${
                    filterType === type
                      ? 'bg-geo-blue text-white'
                      : 'bg-geo-sky text-geo-navy hover:bg-geo-blue/10'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {client?.client_type_display}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-8 mb-12">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-geo-blue/10 flex items-center justify-center">
              <Building2 className="w-5 h-5 text-geo-blue" />
            </div>
            <div>
              <p className="text-2xl font-bold text-geo-navy">{sampleClients.length}+</p>
              <p className="text-sm text-geo-slate">Clients</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <Handshake className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-geo-navy">{totalProjects}+</p>
              <p className="text-sm text-geo-slate">Projects Delivered</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-amber-500/10 flex items-center justify-center">
              <Globe className="w-5 h-5 text-amber-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-geo-navy">6+</p>
              <p className="text-sm text-geo-slate">Countries</p>
            </div>
          </div>
        </div>

        {/* Featured Clients */}
        {!filterType && (
          <div className="mb-12">
            <h3 className="micro-text text-geo-slate mb-4">FEATURED CLIENTS</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {sampleClients.filter(c => c.is_featured).map((client) => (
                <div
                  key={client.id}
                  className="client-card bg-geo-sky rounded-xl p-6 flex flex-col items-center text-center cursor-pointer hover:bg-geo-blue/10 transition-colors"
                  onClick={() => setSelectedClient(client)}
                >
                  {/* Logo placeholder */}
                  <div className="w-16 h-16 rounded-lg bg-white shadow-sm flex items-center justify-center mb-3">
                    {client.logo_url ? (
                      <img
                        src={client.logo_url}
                        alt={client.name}
                        className="w-12 h-12 object-contain"
                      />
                    ) : (
                      <span className="text-xl font-bold text-geo-blue">
                        {client.short_name?.slice(0, 2) || client.name.slice(0, 2)}
                      </span>
                    )}
                  </div>
                  <h4 className="font-semibold text-geo-navy text-sm mb-1">
                    {client.short_name || client.name}
                  </h4>
                  <p className="text-xs text-geo-slate">{client.client_type_display}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Clients Grid */}
        <div>
          <h3 className="micro-text text-geo-slate mb-4">ALL CLIENTS</h3>
          <div
            ref={clientsGridRef}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4"
          >
            {filteredClients.map((client) => (
              <div
                key={client.id}
                className="client-card bg-white border border-geo-navy/10 rounded-xl p-5 hover:shadow-card hover:border-geo-blue/30 transition-all cursor-pointer group"
                onClick={() => setSelectedClient(client)}
              >
                <div className="flex items-start gap-4">
                  {/* Logo */}
                  <div className="w-12 h-12 rounded-lg bg-geo-sky flex items-center justify-center flex-shrink-0">
                    {client.logo_url ? (
                      <img
                        src={client.logo_url}
                        alt={client.name}
                        className="w-8 h-8 object-contain"
                      />
                    ) : (
                      <span className="text-lg font-bold text-geo-blue">
                        {client.short_name?.slice(0, 2) || client.name.slice(0, 2)}
                      </span>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h4 className="font-semibold text-geo-navy text-sm mb-1 truncate group-hover:text-geo-blue transition-colors">
                      {client.short_name || client.name}
                    </h4>
                    <Badge 
                      variant="secondary" 
                      className={`${typeColors[client.client_type] || 'bg-gray-500'} text-white text-[10px] mb-2`}
                    >
                      {client.client_type_display}
                    </Badge>
                    
                    <div className="flex items-center gap-1 text-xs text-geo-slate">
                      <TrendingUp className="w-3 h-3" />
                      {client.projects_count} project{client.projects_count !== 1 ? 's' : ''}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Client Detail Dialog */}
      <Dialog open={!!selectedClient} onOpenChange={() => setSelectedClient(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="sr-only">Client Details</DialogTitle>
          </DialogHeader>
          
          {selectedClient && (
            <div className="space-y-4">
              {/* Header */}
              <div className="flex items-start gap-4">
                <div className="w-16 h-16 rounded-xl bg-geo-sky flex items-center justify-center flex-shrink-0">
                  {selectedClient.logo_url ? (
                    <img
                      src={selectedClient.logo_url}
                      alt={selectedClient.name}
                      className="w-12 h-12 object-contain"
                    />
                  ) : (
                    <span className="text-2xl font-bold text-geo-blue">
                      {selectedClient.short_name?.slice(0, 2) || selectedClient.name.slice(0, 2)}
                    </span>
                  )}
                </div>
                <div className="flex-1">
                  <Badge 
                    className={`${typeColors[selectedClient.client_type] || 'bg-gray-500'} text-white text-xs mb-2`}
                  >
                    {selectedClient.client_type_display}
                  </Badge>
                  <h2 className="font-heading text-xl font-bold text-geo-navy">
                    {selectedClient.name}
                  </h2>
                  {selectedClient.short_name && selectedClient.short_name !== selectedClient.name && (
                    <p className="text-sm text-geo-slate">{selectedClient.short_name}</p>
                  )}
                </div>
              </div>

              {/* Details */}
              <div className="space-y-3">
                {(selectedClient.city || selectedClient.country) && (
                  <div className="flex items-center gap-2 text-sm">
                    <MapPin className="w-4 h-4 text-geo-slate" />
                    <span className="text-geo-slate">
                      {[selectedClient.city, selectedClient.country].filter(Boolean).join(', ')}
                    </span>
                  </div>
                )}

                <div className="flex items-center gap-2 text-sm">
                  <TrendingUp className="w-4 h-4 text-geo-blue" />
                  <span className="text-geo-navy font-medium">
                    {selectedClient.projects_count} project{selectedClient.projects_count !== 1 ? 's' : ''} completed
                  </span>
                </div>

                {selectedClient.description && (
                  <div className="pt-2">
                    <p className="text-geo-slate text-sm leading-relaxed">
                      {selectedClient.description}
                    </p>
                  </div>
                )}

                {selectedClient.website && (
                  <div className="pt-2">
                    <a
                      href={selectedClient.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-geo-blue text-sm font-medium hover:underline"
                    >
                      Visit Website
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
}
