import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { MapPin, X, Check } from 'lucide-react';

export interface ProjectFormData {
  name: string;
  description: string;
  client: string;
  location_name: string;
  country: string;
  lat: number;
  lng: number;
  project_type: string;
  status: string;
  duration_months: string;
  value_usd: string;
}

interface ProjectFormProps {
  initialLat?: number;
  initialLng?: number;
  onSubmit: (data: ProjectFormData) => void;
  onCancel: () => void;
}

const projectTypes = [
  { value: 'ghg_inventory', label: 'GHG Inventory' },
  { value: 'land_information', label: 'Land Information System' },
  { value: 'biodiversity', label: 'Biodiversity & Protected Areas' },
  { value: 'solar_analysis', label: 'Solar Site Suitability' },
  { value: 'tourism_mapping', label: 'Tourism Mapping' },
  { value: 'infrastructure', label: 'Infrastructure & Utilities' },
  { value: 'environmental', label: 'Environmental Assessment' },
  { value: 'capacity_building', label: 'Capacity Building' },
  { value: 'other', label: 'Other' },
];

const statusOptions = [
  { value: 'completed', label: 'Completed' },
  { value: 'ongoing', label: 'Ongoing' },
  { value: 'planned', label: 'Planned' },
];

export default function ProjectForm({
  initialLat,
  initialLng,
  onSubmit,
  onCancel,
}: ProjectFormProps) {
  const [formData, setFormData] = useState<ProjectFormData>({
    name: '',
    description: '',
    client: '',
    location_name: '',
    country: '',
    lat: initialLat || 0,
    lng: initialLng || 0,
    project_type: '',
    status: 'completed',
    duration_months: '',
    value_usd: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof ProjectFormData, string>>>({});

  const validate = (): boolean => {
    const newErrors: Partial<Record<keyof ProjectFormData, string>> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Project name is required';
    }
    if (!formData.location_name.trim()) {
      newErrors.location_name = 'Location name is required';
    }
    if (!formData.country.trim()) {
      newErrors.country = 'Country is required';
    }
    if (!formData.project_type) {
      newErrors.project_type = 'Project type is required';
    }
    if (formData.lat === 0 && formData.lng === 0) {
      newErrors.lat = 'Please select a location on the map';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(formData);
    }
  };

  const updateField = (field: keyof ProjectFormData, value: string | number) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Location Info Banner */}
      {(initialLat && initialLng) && (
        <div className="flex items-center gap-3 p-3 bg-geo-blue/10 rounded-lg">
          <MapPin className="w-5 h-5 text-geo-blue" />
          <div className="flex-1">
            <p className="text-sm font-medium text-geo-navy">Selected Location</p>
            <p className="text-xs text-geo-slate">
              Lat: {initialLat.toFixed(4)}, Lng: {initialLng.toFixed(4)}
            </p>
          </div>
          <Check className="w-5 h-5 text-green-500" />
        </div>
      )}

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name" className="text-geo-navy">
            Project Name <span className="text-red-500">*</span>
          </Label>
          <Input
            id="name"
            value={formData.name}
            onChange={(e) => updateField('name', e.target.value)}
            placeholder="e.g., GHG Inventory Project"
            className={errors.name ? 'border-red-500' : 'border-geo-navy/10'}
          />
          {errors.name && <p className="text-xs text-red-500">{errors.name}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="client" className="text-geo-navy">Client</Label>
          <Input
            id="client"
            value={formData.client}
            onChange={(e) => updateField('client', e.target.value)}
            placeholder="e.g., UNDP"
            className="border-geo-navy/10"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description" className="text-geo-navy">Description</Label>
        <Textarea
          id="description"
          value={formData.description}
          onChange={(e) => updateField('description', e.target.value)}
          placeholder="Brief description of the project..."
          className="border-geo-navy/10 min-h-[80px]"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="location_name" className="text-geo-navy">
            Location <span className="text-red-500">*</span>
          </Label>
          <Input
            id="location_name"
            value={formData.location_name}
            onChange={(e) => updateField('location_name', e.target.value)}
            placeholder="e.g., Nairobi"
            className={errors.location_name ? 'border-red-500' : 'border-geo-navy/10'}
          />
          {errors.location_name && <p className="text-xs text-red-500">{errors.location_name}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="country" className="text-geo-navy">
            Country <span className="text-red-500">*</span>
          </Label>
          <Input
            id="country"
            value={formData.country}
            onChange={(e) => updateField('country', e.target.value)}
            placeholder="e.g., Kenya"
            className={errors.country ? 'border-red-500' : 'border-geo-navy/10'}
          />
          {errors.country && <p className="text-xs text-red-500">{errors.country}</p>}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="project_type" className="text-geo-navy">
            Project Type <span className="text-red-500">*</span>
          </Label>
          <Select
            value={formData.project_type}
            onValueChange={(value) => updateField('project_type', value)}
          >
            <SelectTrigger className={errors.project_type ? 'border-red-500' : 'border-geo-navy/10'}>
              <SelectValue placeholder="Select type" />
            </SelectTrigger>
            <SelectContent>
              {projectTypes.map((type) => (
                <SelectItem key={type.value} value={type.value}>
                  {type.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          {errors.project_type && <p className="text-xs text-red-500">{errors.project_type}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="status" className="text-geo-navy">Status</Label>
          <Select
            value={formData.status}
            onValueChange={(value) => updateField('status', value)}
          >
            <SelectTrigger className="border-geo-navy/10">
              <SelectValue placeholder="Select status" />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((status) => (
                <SelectItem key={status.value} value={status.value}>
                  {status.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="duration_months" className="text-geo-navy">Duration (months)</Label>
          <Input
            id="duration_months"
            type="number"
            value={formData.duration_months}
            onChange={(e) => updateField('duration_months', e.target.value)}
            placeholder="e.g., 12"
            className="border-geo-navy/10"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="value_usd" className="text-geo-navy">Value (USD)</Label>
          <Input
            id="value_usd"
            type="number"
            value={formData.value_usd}
            onChange={(e) => updateField('value_usd', e.target.value)}
            placeholder="e.g., 100000"
            className="border-geo-navy/10"
          />
        </div>
      </div>

      <div className="flex gap-3 pt-4">
        <Button
          type="button"
          variant="outline"
          onClick={onCancel}
          className="flex-1 border-geo-navy/20"
        >
          <X className="w-4 h-4 mr-2" />
          Cancel
        </Button>
        <Button
          type="submit"
          className="flex-1 bg-geo-blue hover:bg-geo-blue/90"
        >
          <Check className="w-4 h-4 mr-2" />
          Add Project
        </Button>
      </div>
    </form>
  );
}
