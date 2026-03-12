import { useEffect, useRef, useState } from 'react';
import * as L from 'leaflet';
import 'leaflet/dist/leaflet.css';

// Fix Leaflet default marker icons
import markerIcon from 'leaflet/dist/images/marker-icon.png';
import markerShadow from 'leaflet/dist/images/marker-shadow.png';

let DefaultIcon = L.icon({
  iconUrl: markerIcon,
  shadowUrl: markerShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});

L.Marker.prototype.options.icon = DefaultIcon;

export interface ProjectLocation {
  id: number;
  name: string;
  description?: string;
  client?: string;
  location_name: string;
  country: string;
  latitude: number;
  longitude: number;
  project_type: string;
  project_type_display?: string;
  status: string;
  image_url?: string;
  value_usd?: number;
  duration_months?: number;
}

interface LeafletMapProps {
  projects: ProjectLocation[];
  onMarkerClick?: (project: ProjectLocation) => void;
  onMapClick?: (lat: number, lng: number) => void;
  selectedProjectId?: number | null;
  allowAddMarker?: boolean;
  center?: [number, number];
  zoom?: number;
  height?: string;
}

// Project type colors
const typeColors: Record<string, string> = {
  ghg_inventory: '#ef4444',
  land_information: '#3b82f6',
  biodiversity: '#22c55e',
  solar_analysis: '#f59e0b',
  tourism_mapping: '#8b5cf6',
  infrastructure: '#06b6d4',
  environmental: '#10b981',
  capacity_building: '#f97316',
  other: '#6b7280',
};

// Custom marker icon generator
const createCustomIcon = (type: string, isSelected: boolean) => {
  const color = typeColors[type] || typeColors.other;
  const size = isSelected ? 32 : 24;
  
  return L.divIcon({
    className: 'custom-marker',
    html: `
      <svg width="${size}" height="${size * 1.4}" viewBox="0 0 24 34" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 0C5.373 0 0 5.373 0 12c0 9 12 22 12 22s12-13 12-22c0-6.627-5.373-12-12-12z" fill="${color}"/>
        <circle cx="12" cy="12" r="5" fill="white"/>
      </svg>
    `,
    iconSize: [size, size * 1.4],
    iconAnchor: [size / 2, size * 1.4],
    popupAnchor: [0, -size * 1.4],
  });
};

export default function LeafletMap({
  projects,
  onMarkerClick,
  onMapClick,
  selectedProjectId,
  allowAddMarker = false,
  center = [0.0236, 37.9062], // Kenya center
  zoom = 5,
  height = '600px',
}: LeafletMapProps) {
  const mapRef = useRef<L.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<Map<number, L.Marker>>(new Map());
  const tempMarkerRef = useRef<L.Marker | null>(null);
  const [isMapReady, setIsMapReady] = useState(false);

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    const map = L.map(mapContainerRef.current, {
      center,
      zoom,
      scrollWheelZoom: true,
    });

    // Add tile layer
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
      maxZoom: 19,
    }).addTo(map);

    // Add satellite layer option
    const satelliteLayer = L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}',
      {
        attribution: 'Tiles &copy; Esri',
        maxZoom: 19,
      }
    );

    const baseLayers = {
      'OpenStreetMap': L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png'),
      'Satellite': satelliteLayer,
    };

    L.control.layers(baseLayers).addTo(map);

    mapRef.current = map;
    setIsMapReady(true);

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [center, zoom]);

  // Handle map click for adding markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !allowAddMarker) return;

    const handleClick = (e: L.LeafletMouseEvent) => {
      const { lat, lng } = e.latlng;
      
      // Remove existing temp marker
      if (tempMarkerRef.current) {
        tempMarkerRef.current.remove();
      }

      // Add new temp marker
      const tempIcon = L.divIcon({
        className: 'temp-marker',
        html: `
          <svg width="32" height="44" viewBox="0 0 24 34" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 0C5.373 0 0 5.373 0 12c0 9 12 22 12 22s12-13 12-22c0-6.627-5.373-12-12-12z" fill="#2F6BFF"/>
            <circle cx="12" cy="12" r="5" fill="white"/>
            <circle cx="12" cy="12" r="3" fill="#2F6BFF"/>
          </svg>
        `,
        iconSize: [32, 44],
        iconAnchor: [16, 44],
      });

      tempMarkerRef.current = L.marker([lat, lng], { icon: tempIcon, draggable: true })
        .addTo(map)
        .bindPopup(`New Location<br>Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}`)
        .openPopup();

      // Handle drag end
      tempMarkerRef.current.on('dragend', (event: L.LeafletEvent) => {
        const marker = event.target as L.Marker;
        const position = marker.getLatLng();
        marker.setPopupContent(`New Location<br>Lat: ${position.lat.toFixed(4)}, Lng: ${position.lng.toFixed(4)}`);
        marker.openPopup();
        onMapClick?.(position.lat, position.lng);
      });

      onMapClick?.(lat, lng);
    };

    map.on('click', handleClick);

    return () => {
      map.off('click', handleClick);
      if (tempMarkerRef.current) {
        tempMarkerRef.current.remove();
      }
    };
  }, [allowAddMarker, onMapClick]);

  // Update markers when projects change
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !isMapReady) return;

    // Clear existing markers
    markersRef.current.forEach((marker) => marker.remove());
    markersRef.current.clear();

    // Add new markers
    projects.forEach((project) => {
      const isSelected = project.id === selectedProjectId;
      const icon = createCustomIcon(project.project_type, isSelected);
      
      const marker = L.marker([project.latitude, project.longitude], { icon })
        .addTo(map)
        .bindPopup(createPopupContent(project));

      marker.on('click', () => {
        onMarkerClick?.(project);
      });

      markersRef.current.set(project.id, marker);
    });

    // Fit bounds if we have projects
    if (projects.length > 0) {
      const bounds = L.latLngBounds(projects.map(p => [p.latitude, p.longitude]));
      map.fitBounds(bounds, { padding: [50, 50], maxZoom: 10 });
    }
  }, [projects, selectedProjectId, onMarkerClick, isMapReady]);

  // Highlight selected marker
  useEffect(() => {
    if (!isMapReady) return;

    markersRef.current.forEach((marker, id) => {
      const project = projects.find(p => p.id === id);
      if (project) {
        const isSelected = id === selectedProjectId;
        marker.setIcon(createCustomIcon(project.project_type, isSelected));
        
        if (isSelected) {
          marker.openPopup();
          mapRef.current?.panTo([project.latitude, project.longitude]);
        }
      }
    });
  }, [selectedProjectId, projects, isMapReady]);

  const createPopupContent = (project: ProjectLocation) => {
    return `
      <div style="min-width: 200px; font-family: Inter, sans-serif;">
        <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600; color: #0E1A2F;">${project.name}</h3>
        <p style="margin: 0 0 4px 0; font-size: 13px; color: #4A5568;">${project.location_name}, ${project.country}</p>
        ${project.client ? `<p style="margin: 0 0 4px 0; font-size: 12px; color: #6b7280;">Client: ${project.client}</p>` : ''}
        ${project.project_type_display ? `<span style="display: inline-block; padding: 2px 8px; background: ${typeColors[project.project_type] || '#6b7280'}20; color: ${typeColors[project.project_type] || '#6b7280'}; border-radius: 999px; font-size: 11px; font-weight: 500;">${project.project_type_display}</span>` : ''}
      </div>
    `;
  };

  return (
    <div 
      ref={mapContainerRef} 
      style={{ height, width: '100%', borderRadius: '16px', overflow: 'hidden' }}
      className="shadow-card"
    />
  );
}
