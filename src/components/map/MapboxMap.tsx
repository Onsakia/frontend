import { useEffect, useRef, useState } from 'react';
import mapboxgl from 'mapbox-gl';
import 'mapbox-gl/dist/mapbox-gl.css';

// You'll need to set your Mapbox token
const MAPBOX_TOKEN = import.meta.env.VITE_MAPBOX_TOKEN || '';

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
}

interface MapboxMapProps {
  projects: ProjectLocation[];
  onMarkerClick?: (project: ProjectLocation) => void;
  onMapClick?: (lat: number, lng: number) => void;
  selectedProjectId?: number | null;
  allowAddMarker?: boolean;
  center?: [number, number];
  zoom?: number;
  height?: string;
  style?: string;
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

export default function MapboxMap({
  projects,
  onMarkerClick,
  onMapClick,
  selectedProjectId,
  allowAddMarker = false,
  center = [37.9062, 0.0236], // Kenya center [lng, lat]
  zoom = 5,
  height = '600px',
  style = 'mapbox://styles/mapbox/light-v11',
}: MapboxMapProps) {
  const mapRef = useRef<mapboxgl.Map | null>(null);
  const mapContainerRef = useRef<HTMLDivElement>(null);
  const markersRef = useRef<Map<number, mapboxgl.Marker>>(new Map());
  const tempMarkerRef = useRef<mapboxgl.Marker | null>(null);
  const [isMapReady, setIsMapReady] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize map
  useEffect(() => {
    if (!mapContainerRef.current || mapRef.current) return;

    if (!MAPBOX_TOKEN) {
      setError('Mapbox token not configured. Please set VITE_MAPBOX_TOKEN environment variable.');
      return;
    }

    mapboxgl.accessToken = MAPBOX_TOKEN;

    const map = new mapboxgl.Map({
      container: mapContainerRef.current,
      style,
      center,
      zoom,
      scrollZoom: true,
    });

    // Add navigation controls
    map.addControl(new mapboxgl.NavigationControl(), 'top-right');

    // Add geolocate control
    map.addControl(
      new mapboxgl.GeolocateControl({
        positionOptions: { enableHighAccuracy: true },
        trackUserLocation: true,
      }),
      'top-right'
    );

    // Add scale control
    map.addControl(new mapboxgl.ScaleControl(), 'bottom-left');

    map.on('load', () => {
      setIsMapReady(true);
    });

    mapRef.current = map;

    return () => {
      map.remove();
      mapRef.current = null;
    };
  }, [center, zoom, style]);

  // Handle map click for adding markers
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !isMapReady || !allowAddMarker) return;

    const handleClick = (e: mapboxgl.MapMouseEvent) => {
      const { lng, lat } = e.lngLat;

      // Remove existing temp marker
      if (tempMarkerRef.current) {
        tempMarkerRef.current.remove();
      }

      // Create temp marker element
      const el = document.createElement('div');
      el.innerHTML = `
        <svg width="32" height="44" viewBox="0 0 24 34" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 0C5.373 0 0 5.373 0 12c0 9 12 22 12 22s12-13 12-22c0-6.627-5.373-12-12-12z" fill="#2F6BFF"/>
          <circle cx="12" cy="12" r="5" fill="white"/>
          <circle cx="12" cy="12" r="3" fill="#2F6BFF"/>
        </svg>
      `;
      el.style.cursor = 'move';

      tempMarkerRef.current = new mapboxgl.Marker({
        element: el,
        draggable: true,
      })
        .setLngLat([lng, lat])
        .setPopup(
          new mapboxgl.Popup({ offset: 25 }).setHTML(
            `<strong>New Location</strong><br>Lat: ${lat.toFixed(4)}, Lng: ${lng.toFixed(4)}`
          )
        )
        .addTo(map)
        .togglePopup();

      tempMarkerRef.current.on('dragend', () => {
        const newLngLat = tempMarkerRef.current?.getLngLat();
        if (newLngLat) {
          tempMarkerRef.current?.setPopup(
            new mapboxgl.Popup({ offset: 25 }).setHTML(
              `<strong>New Location</strong><br>Lat: ${newLngLat.lat.toFixed(4)}, Lng: ${newLngLat.lng.toFixed(4)}`
            )
          );
          onMapClick?.(newLngLat.lat, newLngLat.lng);
        }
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
  }, [allowAddMarker, onMapClick, isMapReady]);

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
      const color = typeColors[project.project_type] || typeColors.other;
      const size = isSelected ? 40 : 32;

      // Create marker element
      const el = document.createElement('div');
      el.innerHTML = `
        <svg width="${size}" height="${size * 1.375}" viewBox="0 0 24 34" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 0C5.373 0 0 5.373 0 12c0 9 12 22 12 22s12-13 12-22c0-6.627-5.373-12-12-12z" fill="${color}"/>
          <circle cx="12" cy="12" r="5" fill="white"/>
        </svg>
      `;
      el.style.cursor = 'pointer';

      const marker = new mapboxgl.Marker({ element: el })
        .setLngLat([project.longitude, project.latitude])
        .setPopup(
          new mapboxgl.Popup({ offset: 25 }).setHTML(createPopupContent(project))
        )
        .addTo(map);

      marker.getElement().addEventListener('click', () => {
        onMarkerClick?.(project);
      });

      markersRef.current.set(project.id, marker);
    });

    // Fit bounds if we have projects
    if (projects.length > 0) {
      const bounds = new mapboxgl.LngLatBounds();
      projects.forEach((p) => bounds.extend([p.longitude, p.latitude]));
      map.fitBounds(bounds, { padding: 50, maxZoom: 10 });
    }
  }, [projects, selectedProjectId, onMarkerClick, isMapReady]);

  // Highlight selected marker
  useEffect(() => {
    if (!isMapReady) return;

    markersRef.current.forEach((marker, id) => {
      const project = projects.find((p) => p.id === id);
      if (project) {
        const isSelected = id === selectedProjectId;
        const color = typeColors[project.project_type] || typeColors.other;
        const size = isSelected ? 40 : 32;

        const el = marker.getElement();
        el.innerHTML = `
          <svg width="${size}" height="${size * 1.375}" viewBox="0 0 24 34" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 0C5.373 0 0 5.373 0 12c0 9 12 22 12 22s12-13 12-22c0-6.627-5.373-12-12-12z" fill="${color}"/>
            <circle cx="12" cy="12" r="5" fill="white"/>
          </svg>
        `;

        if (isSelected) {
          marker.togglePopup();
          mapRef.current?.panTo([project.longitude, project.latitude]);
        }
      }
    });
  }, [selectedProjectId, projects, isMapReady]);

  const createPopupContent = (project: ProjectLocation) => {
    const color = typeColors[project.project_type] || typeColors.other;
    return `
      <div style="min-width: 200px; font-family: Inter, sans-serif; padding: 8px;">
        <h3 style="margin: 0 0 8px 0; font-size: 16px; font-weight: 600; color: #0E1A2F;">${project.name}</h3>
        <p style="margin: 0 0 4px 0; font-size: 13px; color: #4A5568;">${project.location_name}, ${project.country}</p>
        ${project.client ? `<p style="margin: 0 0 8px 0; font-size: 12px; color: #6b7280;">Client: ${project.client}</p>` : ''}
        ${project.project_type_display ? `<span style="display: inline-block; padding: 4px 12px; background: ${color}20; color: ${color}; border-radius: 999px; font-size: 11px; font-weight: 500;">${project.project_type_display}</span>` : ''}
      </div>
    `;
  };

  if (error) {
    return (
      <div 
        style={{ height, width: '100%', borderRadius: '16px' }}
        className="flex items-center justify-center bg-geo-sky shadow-card"
      >
        <div className="text-center p-8">
          <p className="text-geo-slate mb-2">{error}</p>
          <p className="text-sm text-geo-slate/60">Please configure your Mapbox token to use this feature.</p>
        </div>
      </div>
    );
  }

  return (
    <div 
      ref={mapContainerRef} 
      style={{ height, width: '100%', borderRadius: '16px', overflow: 'hidden' }}
      className="shadow-card"
    />
  );
}
