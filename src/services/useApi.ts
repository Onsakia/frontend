// React hooks for API data fetching
import { useState, useEffect, useCallback } from 'react';
import { 
  ProjectsApi, 
  StaffApi, 
  ClientsApi,
  type ProjectLocation,
  type StaffMember,
  type Client 
} from './api';

// Generic hook for API data fetching
function useApiData<T>(
  fetchFn: () => Promise<T>,
  deps: unknown[] = []
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isMounted = true;

    const fetchData = async () => {
      setLoading(true);
      setError(null);

      try {
        const result = await fetchFn();
        if (isMounted) {
          setData(result);
        }
      } catch (err) {
        if (isMounted) {
          setError(err instanceof Error ? err : new Error('Unknown error'));
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      isMounted = false;
    };
  }, deps);

  return { data, loading, error, refetch: () => fetchFn() };
}

// Hook for projects
export function useProjects() {
  return useApiData<ProjectLocation[]>(() => ProjectsApi.getAll());
}

export function useProject(id: number) {
  return useApiData<ProjectLocation>(() => ProjectsApi.getById(id), [id]);
}

export interface GeoJSONFeatureCollection {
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
}

export function useProjectsGeoJSON() {
  return useApiData<GeoJSONFeatureCollection>(() => ProjectsApi.getGeoJSON());
}

export function useProjectsByCountry() {
  return useApiData<Array<{ country: string; count: number }>>(
    () => ProjectsApi.getByCountry()
  );
}

export function useProjectsByType() {
  return useApiData<Array<{ type: string; display: string; count: number }>>(
    () => ProjectsApi.getByType()
  );
}

// Hook for staff
export function useStaff(params?: { department?: string; featured?: boolean }) {
  return useApiData<StaffMember[]>(() => StaffApi.getAll(params), [
    params?.department,
    params?.featured,
  ]);
}

export function useStaffMember(id: number) {
  return useApiData<StaffMember>(() => StaffApi.getById(id), [id]);
}

export function useFeaturedStaff() {
  return useApiData<StaffMember[]>(() => StaffApi.getFeatured());
}

export function useLeadership() {
  return useApiData<StaffMember[]>(() => StaffApi.getLeadership());
}

export function useStaffByDepartment() {
  return useApiData<Array<{ department: string; display: string; count: number }>>(
    () => StaffApi.getByDepartment()
  );
}

// Hook for clients
export function useClients(params?: { type?: string; featured?: boolean }) {
  return useApiData<Client[]>(() => ClientsApi.getAll(params), [
    params?.type,
    params?.featured,
  ]);
}

export function useClient(id: number) {
  return useApiData<Client>(() => ClientsApi.getById(id), [id]);
}

export function useFeaturedClients() {
  return useApiData<Client[]>(() => ClientsApi.getFeatured());
}

export function useClientsByType() {
  return useApiData<Array<{ type: string; display: string; count: number }>>(
    () => ClientsApi.getByType()
  );
}

export function useClientsByCountry() {
  return useApiData<Array<{ country: string; count: number }>>(
    () => ClientsApi.getByCountry()
  );
}

// Hook for manual API calls (mutations)
export function useApiMutation<T, D = unknown>(
  mutationFn: (data: D) => Promise<T>
) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  const mutate = useCallback(async (data: D): Promise<T | null> => {
    setLoading(true);
    setError(null);

    try {
      const result = await mutationFn(data);
      return result;
    } catch (err) {
      const error = err instanceof Error ? err : new Error('Unknown error');
      setError(error);
      return null;
    } finally {
      setLoading(false);
    }
  }, [mutationFn]);

  return { mutate, loading, error };
}

export default useApiData;
