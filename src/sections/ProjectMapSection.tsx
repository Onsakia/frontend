import { useState, useEffect, useCallback, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Map as MapIcon, Layers, Plus, List, MapPin, ExternalLink } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';
import LeafletMap, { type ProjectLocation } from '@/components/map/LeafletMap';
import MapboxMap from '@/components/map/MapboxMap';
import ProjectForm, { type ProjectFormData } from '@/components/map/ProjectForm';

gsap.registerPlugin(ScrollTrigger);

// Project type colors
const typeColors: Record<string, string> = {
  ghg_inventory: 'bg-red-500',
  land_information: 'bg-blue-500',
  biodiversity: 'bg-green-500',
  solar_analysis: 'bg-amber-500',
  tourism_mapping: 'bg-purple-500',
  infrastructure: 'bg-cyan-500',
  environmental: 'bg-emerald-500',
  capacity_building: 'bg-orange-500',
  other: 'bg-gray-500',
};

const typeLabels: Record<string, string> = {
  ghg_inventory: 'GHG Inventory',
  land_information: 'Land Information',
  biodiversity: 'Biodiversity',
  solar_analysis: 'Solar Analysis',
  tourism_mapping: 'Tourism',
  infrastructure: 'Infrastructure',
  environmental: 'Environmental',
  capacity_building: 'Capacity Building',
  other: 'Other',
};

// Initial project data (from company profile)
const initialProjects: ProjectLocation[] = [
  {
    id: 1,
    name: 'Greenhouse Gas Inventory',
    description: 'Development of GHG Inventory and First National Communication for Somalia to the UNFCCC.',
    client: 'UNDP Somalia',
    location_name: 'Mogadishu',
    country: 'Somalia',
    latitude: 2.0469,
    longitude: 45.3182,
    project_type: 'ghg_inventory',
    project_type_display: 'GHG Inventory',
    status: 'completed',
    value_usd: 281750,
    image_url: '/project_rail_corridor.jpg',
  },
  {
    id: 2,
    name: 'Land Information System',
    description: 'Comprehensive LIMS development for Nakuru County.',
    client: 'County Government of Nakuru',
    location_name: 'Nakuru',
    country: 'Kenya',
    latitude: -0.3031,
    longitude: 36.0667,
    project_type: 'land_information',
    project_type_display: 'Land Information System',
    status: 'completed',
    value_usd: 333000,
    image_url: '/project_land_parcels.jpg',
  },
  {
    id: 3,
    name: 'Biodiversity Information System',
    description: 'GIS-based platform for protected areas and biodiversity conservation.',
    client: 'UNDP Swaziland',
    location_name: 'Mbabane',
    country: 'Swaziland',
    latitude: -26.3167,
    longitude: 31.1333,
    project_type: 'biodiversity',
    project_type_display: 'Biodiversity & Protected Areas',
    status: 'completed',
    value_usd: 32000,
    image_url: '/project_biodiversity.jpg',
  },
  {
    id: 4,
    name: 'Solar Site Suitability Analysis',
    description: 'Identification of potential areas for solar power harvesting.',
    client: 'GeoMeasure Surveyors',
    location_name: 'Nationwide',
    country: 'Kenya',
    latitude: 0.0236,
    longitude: 37.9062,
    project_type: 'solar_analysis',
    project_type_display: 'Solar Site Suitability',
    status: 'completed',
    image_url: '/project_solar_farm.jpg',
  },
  {
    id: 5,
    name: 'Tourism Mapping - Nandi',
    description: 'Feasibility study and mapping of tourism sites.',
    client: 'Nandi County Government',
    location_name: 'Kapsabet',
    country: 'Kenya',
    latitude: 0.2000,
    longitude: 35.1833,
    project_type: 'tourism_mapping',
    project_type_display: 'Tourism Mapping',
    status: 'completed',
    image_url: '/project_tourism.jpg',
  },
  {
    id: 6,
    name: 'GHG Inventory - Ethiopia',
    description: 'Capacity building on GHG Inventory compilation.',
    client: 'UNDP Ethiopia',
    location_name: 'Addis Ababa',
    country: 'Ethiopia',
    latitude: 9.0192,
    longitude: 38.7469,
    project_type: 'ghg_inventory',
    project_type_display: 'GHG Inventory',
    status: 'completed',
    value_usd: 336000,
    image_url: '/project_rail_corridor.jpg',
  },
];

export default function ProjectMapSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const topLineRef = useRef<HTMLDivElement>(null);
  
  const [projects, setProjects] = useState<ProjectLocation[]>(initialProjects);
  const [mapProvider, setMapProvider] = useState<'leaflet' | 'mapbox'>('leaflet');
  const [selectedProject, setSelectedProject] = useState<ProjectLocation | null>(null);
  const [isAddingProject, setIsAddingProject] = useState(false);
  const [newProjectLocation, setNewProjectLocation] = useState<{ lat: number; lng: number } | null>(null);
  const [showProjectList, setShowProjectList] = useState(false);

  // Scroll animations
  useEffect(() => {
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
    }, section);

    return () => ctx.revert();
  }, []);

  const handleMarkerClick = useCallback((project: ProjectLocation) => {
    setSelectedProject(project);
    setShowProjectList(false);
  }, []);

  const handleMapClick = useCallback((lat: number, lng: number) => {
    setNewProjectLocation({ lat, lng });
  }, []);

  const handleAddProject = (formData: ProjectFormData) => {
    const newProject: ProjectLocation = {
      id: Date.now(),
      name: formData.name,
      description: formData.description,
      client: formData.client,
      location_name: formData.location_name,
      country: formData.country,
      latitude: parseFloat(formData.lat.toString()),
      longitude: parseFloat(formData.lng.toString()),
      project_type: formData.project_type,
      project_type_display: typeLabels[formData.project_type],
      status: formData.status,
      duration_months: formData.duration_months ? parseInt(formData.duration_months) : undefined,
      value_usd: formData.value_usd ? parseFloat(formData.value_usd) : undefined,
    };

    setProjects((prev) => [...prev, newProject]);
    setIsAddingProject(false);
    setNewProjectLocation(null);
    setSelectedProject(newProject);
  };

  return (
    <section
      ref={sectionRef}
      id="project-map"
      className="section-flowing z-[55] bg-geo-sky py-20"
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
              Project Map
            </h2>
            <p className="body-text text-geo-slate max-w-lg">
              Explore our project locations across Africa. Click on markers to view project details, or add new projects to the map.
            </p>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-3">
            {/* Map Provider Toggle */}
            <div className="flex items-center bg-white rounded-lg p-1 shadow-sm border border-geo-navy/10">
              <button
                onClick={() => setMapProvider('leaflet')}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  mapProvider === 'leaflet'
                    ? 'bg-geo-blue text-white'
                    : 'text-geo-slate hover:text-geo-navy'
                }`}
              >
                <MapIcon className="w-4 h-4" />
                Leaflet
              </button>
              <button
                onClick={() => setMapProvider('mapbox')}
                className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                  mapProvider === 'mapbox'
                    ? 'bg-geo-blue text-white'
                    : 'text-geo-slate hover:text-geo-navy'
                }`}
              >
                <Layers className="w-4 h-4" />
                Mapbox GL
              </button>
            </div>

            {/* Action Buttons */}
            <Button
              onClick={() => setIsAddingProject(true)}
              variant="outline"
              className="border-geo-navy/20"
            >
              <Plus className="w-4 h-4 mr-2" />
              Add Project
            </Button>

            <Button
              onClick={() => setShowProjectList(!showProjectList)}
              variant={showProjectList ? 'default' : 'outline'}
              className={showProjectList ? 'bg-geo-blue' : 'border-geo-navy/20'}
            >
              <List className="w-4 h-4 mr-2" />
              Projects ({projects.length})
            </Button>
          </div>
        </div>

        {/* Legend */}
        <div className="flex flex-wrap gap-2 mb-6">
          {Object.entries(typeLabels).map(([type, label]) => (
            <div key={type} className="flex items-center gap-1.5">
              <div className={`w-3 h-3 rounded-full ${typeColors[type] || 'bg-gray-500'}`} />
              <span className="text-xs text-geo-slate">{label}</span>
            </div>
          ))}
        </div>

        {/* Map Container */}
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map */}
          <div className={`lg:col-span-${showProjectList ? '2' : '3'}`}>
            {mapProvider === 'leaflet' ? (
              <LeafletMap
                projects={projects}
                onMarkerClick={handleMarkerClick}
                onMapClick={isAddingProject ? handleMapClick : undefined}
                selectedProjectId={selectedProject?.id}
                allowAddMarker={isAddingProject}
                height="600px"
              />
            ) : (
              <MapboxMap
                projects={projects}
                onMarkerClick={handleMarkerClick}
                onMapClick={isAddingProject ? handleMapClick : undefined}
                selectedProjectId={selectedProject?.id}
                allowAddMarker={isAddingProject}
                height="600px"
              />
            )}

            {/* Add Project Hint */}
            {isAddingProject && !newProjectLocation && (
              <div className="mt-4 p-4 bg-geo-blue/10 rounded-lg flex items-center gap-3">
                <MapPin className="w-5 h-5 text-geo-blue" />
                <p className="text-sm text-geo-navy">
                  Click on the map to select a location for the new project.
                </p>
              </div>
            )}
          </div>

          {/* Project List Sidebar */}
          {showProjectList && (
            <div className="bg-white rounded-2xl shadow-card p-4 max-h-[600px] overflow-y-auto">
              <h3 className="font-heading font-semibold text-geo-navy mb-4 sticky top-0 bg-white pb-2 border-b">
                All Projects
              </h3>
              <div className="space-y-3">
                {projects.map((project) => (
                  <button
                    key={project.id}
                    onClick={() => handleMarkerClick(project)}
                    className={`w-full text-left p-3 rounded-xl transition-colors ${
                      selectedProject?.id === project.id
                        ? 'bg-geo-blue/10 border border-geo-blue/30'
                        : 'hover:bg-geo-sky/50 border border-transparent'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`w-3 h-3 rounded-full mt-1 ${typeColors[project.project_type]}`} />
                      <div className="flex-1 min-w-0">
                        <h4 className="font-medium text-geo-navy text-sm truncate">
                          {project.name}
                        </h4>
                        <p className="text-xs text-geo-slate">
                          {project.location_name}, {project.country}
                        </p>
                        {project.client && (
                          <p className="text-xs text-geo-slate/70 mt-0.5">
                            {project.client}
                          </p>
                        )}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Project Detail Dialog */}
      <Dialog open={!!selectedProject && !isAddingProject} onOpenChange={() => setSelectedProject(null)}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl">{selectedProject?.name}</DialogTitle>
          </DialogHeader>
          {selectedProject && (
            <div className="space-y-4">
              {selectedProject.image_url && (
                <img
                  src={selectedProject.image_url}
                  alt={selectedProject.name}
                  className="w-full h-40 object-cover rounded-xl"
                />
              )}
              
              <div className="flex items-center gap-2">
                <Badge 
                  variant="secondary"
                  className={`${typeColors[selectedProject.project_type]?.replace('bg-', 'bg-opacity-20 text-')} bg-opacity-20`}
                >
                  {selectedProject.project_type_display || typeLabels[selectedProject.project_type]}
                </Badge>
                <Badge variant="outline">
                  {selectedProject.status}
                </Badge>
              </div>

              <p className="text-geo-slate text-sm">
                {selectedProject.description}
              </p>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-geo-slate">Location:</span>
                  <p className="font-medium text-geo-navy">
                    {selectedProject.location_name}, {selectedProject.country}
                  </p>
                </div>
                {selectedProject.client && (
                  <div>
                    <span className="text-geo-slate">Client:</span>
                    <p className="font-medium text-geo-navy">{selectedProject.client}</p>
                  </div>
                )}
                {selectedProject.value_usd && (
                  <div>
                    <span className="text-geo-slate">Value:</span>
                    <p className="font-medium text-geo-navy">
                      ${selectedProject.value_usd.toLocaleString()}
                    </p>
                  </div>
                )}
                {selectedProject.duration_months && (
                  <div>
                    <span className="text-geo-slate">Duration:</span>
                    <p className="font-medium text-geo-navy">
                      {selectedProject.duration_months} months
                    </p>
                  </div>
                )}
              </div>

              <div className="pt-2">
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 text-geo-blue text-sm font-medium hover:underline"
                >
                  View in projects
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Project Dialog */}
      <Dialog open={isAddingProject} onOpenChange={(open) => {
        if (!open) {
          setIsAddingProject(false);
          setNewProjectLocation(null);
        }
      }}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-heading text-xl flex items-center gap-2">
              <Plus className="w-5 h-5" />
              Add New Project
            </DialogTitle>
          </DialogHeader>
          <ProjectForm
            initialLat={newProjectLocation?.lat}
            initialLng={newProjectLocation?.lng}
            onSubmit={handleAddProject}
            onCancel={() => {
              setIsAddingProject(false);
              setNewProjectLocation(null);
            }}
          />
        </DialogContent>
      </Dialog>
    </section>
  );
}
