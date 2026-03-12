// API Service for Geo-Envi Backend
// Django REST API connection

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000/api';

// Generic fetch wrapper with error handling
async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${API_BASE_URL}${endpoint}`;
  
  const defaultOptions: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
    },
  };

  const response = await fetch(url, { ...defaultOptions, ...options });
  
  if (!response.ok) {
    const error = await response.json().catch(() => ({ message: 'Unknown error' }));
    throw new Error(error.message || `HTTP ${response.status}: ${response.statusText}`);
  }

  return response.json();
}

// ==================== PROJECTS API ====================

export interface ProjectLocation {
  id: number;
  name: string;
  description: string;
  client: string;
  location_name: string;
  country: string;
  latitude: number;
  longitude: number;
  project_type: string;
  project_type_display: string;
  status: string;
  status_display: string;
  start_date: string | null;
  end_date: string | null;
  value_usd: number | null;
  duration_months: number | null;
  image_url: string;
  is_active: boolean;
}

export interface ProjectCreateData {
  name: string;
  description?: string;
  client?: string;
  location_name: string;
  country: string;
  lat: number;
  lng: number;
  project_type: string;
  status?: string;
  start_date?: string;
  end_date?: string;
  value_usd?: number;
  duration_months?: number;
  image_url?: string;
}

export const ProjectsApi = {
  // Get all projects
  getAll: () => fetchApi<ProjectLocation[]>('/projects/'),
  
  // Get single project
  getById: (id: number) => fetchApi<ProjectLocation>(`/projects/${id}/`),
  
  // Create new project
  create: (data: ProjectCreateData) => 
    fetchApi<ProjectLocation>('/projects/', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  // Update project
  update: (id: number, data: Partial<ProjectCreateData>) =>
    fetchApi<ProjectLocation>(`/projects/${id}/`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  
  // Delete project
  delete: (id: number) =>
    fetchApi<void>(`/projects/${id}/`, {
      method: 'DELETE',
    }),
  
  // Get projects as GeoJSON
  getGeoJSON: () => fetchApi<{
    type: 'FeatureCollection';
    features: Array<{
      type: 'Feature';
      geometry: {
        type: 'Point';
        coordinates: [number, number];
      };
      properties: Record<string, unknown>;
      id: number;
    }>;
  }>('/projects/geojson/'),
  
  // Get projects by country
  getByCountry: () => fetchApi<Array<{ country: string; count: number }>>('/projects/by_country/'),
  
  // Get projects by type
  getByType: () => fetchApi<Array<{ type: string; display: string; count: number }>>('/projects/by_type/'),
  
  // Find nearby projects
  getNearby: (lat: number, lng: number, radius: number = 100) =>
    fetchApi<ProjectLocation[]>(`/projects/nearby/?lat=${lat}&lng=${lng}&radius=${radius}`),
  
  // Get project bounds
  getBounds: () => fetchApi<{
    min_lng: number;
    min_lat: number;
    max_lng: number;
    max_lat: number;
  }>('/projects/bounds/'),
};

// ==================== STAFF API ====================

export interface StaffMember {
  id: number;
  first_name: string;
  last_name: string;
  full_name: string;
  email: string;
  phone: string;
  title: string;
  title_display: string;
  department: string;
  department_display: string;
  specialization: string;
  bio: string;
  qualifications: string;
  experience_years: number | null;
  photo_url: string | null;
  linkedin_url: string;
  is_active: boolean;
  is_featured: boolean;
  display_order: number;
}

export interface StaffCreateData {
  first_name: string;
  last_name: string;
  email?: string;
  phone?: string;
  title?: string;
  department?: string;
  specialization?: string;
  bio?: string;
  qualifications?: string;
  experience_years?: number;
  linkedin_url?: string;
  is_active?: boolean;
  is_featured?: boolean;
  display_order?: number;
}

export const StaffApi = {
  // Get all staff
  getAll: (params?: { department?: string; featured?: boolean }) => {
    const queryParams = new URLSearchParams();
    if (params?.department) queryParams.append('department', params.department);
    if (params?.featured) queryParams.append('featured', 'true');
    const query = queryParams.toString();
    return fetchApi<StaffMember[]>(`/staff/${query ? `?${query}` : ''}`);
  },
  
  // Get single staff member
  getById: (id: number) => fetchApi<StaffMember>(`/staff/${id}/`),
  
  // Create staff member
  create: (data: StaffCreateData) =>
    fetchApi<StaffMember>('/staff/', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  // Update staff member
  update: (id: number, data: Partial<StaffCreateData>) =>
    fetchApi<StaffMember>(`/staff/${id}/`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  
  // Delete staff member
  delete: (id: number) =>
    fetchApi<void>(`/staff/${id}/`, {
      method: 'DELETE',
    }),
  
  // Get staff by department
  getByDepartment: () => fetchApi<Array<{
    department: string;
    display: string;
    count: number;
  }>>('/staff/by_department/'),
  
  // Get featured staff
  getFeatured: () => fetchApi<StaffMember[]>('/staff/featured/'),
  
  // Get leadership team
  getLeadership: () => fetchApi<StaffMember[]>('/staff/leadership/'),
};

// ==================== CLIENTS API ====================

export interface Client {
  id: number;
  name: string;
  short_name: string;
  client_type: string;
  client_type_display: string;
  website: string;
  email: string;
  phone: string;
  city: string;
  country: string;
  description: string;
  logo_url: string | null;
  projects_count: number;
  is_active: boolean;
  is_featured: boolean;
  display_order: number;
}

export interface ClientCreateData {
  name: string;
  short_name?: string;
  client_type?: string;
  website?: string;
  email?: string;
  phone?: string;
  city?: string;
  country?: string;
  description?: string;
  projects_count?: number;
  is_active?: boolean;
  is_featured?: boolean;
  display_order?: number;
}

export const ClientsApi = {
  // Get all clients
  getAll: (params?: { type?: string; featured?: boolean }) => {
    const queryParams = new URLSearchParams();
    if (params?.type) queryParams.append('type', params.type);
    if (params?.featured) queryParams.append('featured', 'true');
    const query = queryParams.toString();
    return fetchApi<Client[]>(`/clients/${query ? `?${query}` : ''}`);
  },
  
  // Get single client
  getById: (id: number) => fetchApi<Client>(`/clients/${id}/`),
  
  // Create client
  create: (data: ClientCreateData) =>
    fetchApi<Client>('/clients/', {
      method: 'POST',
      body: JSON.stringify(data),
    }),
  
  // Update client
  update: (id: number, data: Partial<ClientCreateData>) =>
    fetchApi<Client>(`/clients/${id}/`, {
      method: 'PUT',
      body: JSON.stringify(data),
    }),
  
  // Delete client
  delete: (id: number) =>
    fetchApi<void>(`/clients/${id}/`, {
      method: 'DELETE',
    }),
  
  // Get clients by type
  getByType: () => fetchApi<Array<{
    type: string;
    display: string;
    count: number;
  }>>('/clients/by_type/'),
  
  // Get featured clients
  getFeatured: () => fetchApi<Client[]>('/clients/featured/'),
  
  // Get clients by country
  getByCountry: () => fetchApi<Array<{ country: string; count: number }>>('/clients/by_country/'),
};

// ==================== UPLOAD API ====================

export const UploadApi = {
  // Upload staff photo
  uploadStaffPhoto: async (file: File, staffId: number) => {
    const formData = new FormData();
    formData.append('photo', file);
    
    const response = await fetch(`${API_BASE_URL}/staff/${staffId}/`, {
      method: 'PATCH',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error('Failed to upload photo');
    }
    
    return response.json();
  },
  
  // Upload client logo
  uploadClientLogo: async (file: File, clientId: number) => {
    const formData = new FormData();
    formData.append('logo', file);
    
    const response = await fetch(`${API_BASE_URL}/clients/${clientId}/`, {
      method: 'PATCH',
      body: formData,
    });
    
    if (!response.ok) {
      throw new Error('Failed to upload logo');
    }
    
    return response.json();
  },
};

// Export all APIs
export const ApiService = {
  projects: ProjectsApi,
  staff: StaffApi,
  clients: ClientsApi,
  upload: UploadApi,
};

export default ApiService;
