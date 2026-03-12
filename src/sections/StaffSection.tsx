import { useRef, useLayoutEffect, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Linkedin, Mail, Award, Users } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Badge } from '@/components/ui/badge';

gsap.registerPlugin(ScrollTrigger);

// Staff member interface
interface StaffMember {
  id: number;
  full_name: string;
  title: string;
  title_display: string;
  department: string;
  department_display: string;
  specialization: string;
  bio: string;
  qualifications: string;
  experience_years?: number;
  photo_url?: string;
  email?: string;
  linkedin_url?: string;
  is_featured: boolean;
}

// Sample staff data (would come from API)
const sampleStaff: StaffMember[] = [
  {
    id: 1,
    full_name: 'Fredrick Mokua',
    title: 'senior',
    title_display: 'Senior Consultant',
    department: 'gis',
    department_display: 'GIS & Remote Sensing',
    specialization: 'AFOLU Expert, Database Specialist',
    bio: 'Experienced GIS professional with expertise in agricultural forestry and land use (AFOLU) systems, greenhouse gas inventories, and spatial database management.',
    qualifications: 'MSc in Geographic Information Systems, BSc in Environmental Science',
    experience_years: 12,
    is_featured: true,
  },
  {
    id: 2,
    full_name: 'Philip Kipmichingi',
    title: 'manager',
    title_display: 'Operations Manager',
    department: 'management',
    department_display: 'Management',
    specialization: 'Operations and Strategic Management',
    bio: 'Strategic operations leader with extensive experience in project management and organizational development across East Africa.',
    qualifications: 'MBA, BSc in Business Administration',
    experience_years: 15,
    is_featured: true,
  },
  {
    id: 3,
    full_name: 'Gabriel Sanya',
    title: 'senior',
    title_display: 'Senior Consultant',
    department: 'gis',
    department_display: 'GIS & Remote Sensing',
    specialization: 'GIS and Web Mapping Expert',
    bio: 'Expert in web-based GIS solutions, spatial data visualization, and interactive mapping applications for government and private sector clients.',
    qualifications: 'MSc in Geoinformatics, BSc in Surveying',
    experience_years: 10,
    is_featured: true,
  },
  {
    id: 4,
    full_name: 'Viola Kirui',
    title: 'senior',
    title_display: 'Senior Consultant',
    department: 'gis',
    department_display: 'GIS & Remote Sensing',
    specialization: 'GIS and Remote Sensing Expert',
    bio: 'Specialist in satellite imagery analysis, remote sensing applications, and spatial modeling for environmental monitoring.',
    qualifications: 'MSc in Remote Sensing, BSc in Geography',
    experience_years: 8,
    is_featured: false,
  },
  {
    id: 5,
    full_name: 'Hilda Manzi',
    title: 'senior',
    title_display: 'Senior Consultant',
    department: 'environmental',
    department_display: 'Environmental Science',
    specialization: 'Climate Change & Environmental Specialist',
    bio: 'Environmental scientist specializing in climate change assessments, environmental impact studies, and sustainability planning.',
    qualifications: 'MSc in Environmental Science, BSc in Biology',
    experience_years: 9,
    is_featured: false,
  },
  {
    id: 6,
    full_name: 'Josphat Makanga',
    title: 'consultant',
    title_display: 'Consultant',
    department: 'gis',
    department_display: 'GIS & Remote Sensing',
    specialization: 'Survey and Photogrammetry',
    bio: 'Professional surveyor with expertise in land surveying, photogrammetry, and cadastral mapping.',
    qualifications: 'BSc in Surveying and Mapping',
    experience_years: 7,
    is_featured: false,
  },
  {
    id: 7,
    full_name: 'Andre Kooiman',
    title: 'director',
    title_display: 'Director',
    department: 'management',
    department_display: 'Management',
    specialization: 'Team Lead, Natural Resource Management',
    bio: 'Senior director with extensive experience in leading multi-disciplinary teams on complex geospatial and environmental projects.',
    qualifications: 'PhD in Natural Resource Management, MSc in GIS',
    experience_years: 20,
    is_featured: true,
  },
  {
    id: 8,
    full_name: 'Solomon Berhanu',
    title: 'senior',
    title_display: 'Senior Consultant',
    department: 'environmental',
    department_display: 'Environmental Science',
    specialization: 'Policy and Mitigation Expert',
    bio: 'Expert in environmental policy development, climate change mitigation strategies, and GHG inventory methodologies.',
    qualifications: 'MSc in Environmental Policy, BSc in Chemistry',
    experience_years: 11,
    is_featured: false,
  },
];

// Department colors
const departmentColors: Record<string, string> = {
  management: 'bg-geo-blue',
  gis: 'bg-emerald-500',
  environmental: 'bg-green-500',
  engineering: 'bg-orange-500',
  it: 'bg-purple-500',
  admin: 'bg-gray-500',
  field: 'bg-amber-500',
  consultant: 'bg-cyan-500',
};

export default function StaffSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const h2Ref = useRef<HTMLHeadingElement>(null);
  const topLineRef = useRef<HTMLDivElement>(null);
  const staffGridRef = useRef<HTMLDivElement>(null);
  
  const [selectedStaff, setSelectedStaff] = useState<StaffMember | null>(null);
  const [filterDepartment, setFilterDepartment] = useState<string | null>(null);

  // Get unique departments
  const departments = [...new Set(sampleStaff.map(s => s.department))];
  
  // Filter staff
  const filteredStaff = filterDepartment
    ? sampleStaff.filter(s => s.department === filterDepartment)
    : sampleStaff;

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

      // Staff cards animation
      const cards = staffGridRef.current?.querySelectorAll('.staff-card');
      if (cards) {
        cards.forEach((card, i) => {
          gsap.fromTo(card,
            { y: 30, opacity: 0 },
            {
              y: 0,
              opacity: 1,
              delay: i * 0.05,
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
  }, [filteredStaff]);

  return (
    <section
      ref={sectionRef}
      id="team"
      className="section-flowing z-[65] bg-geo-sky py-20"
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
              Our Team
            </h2>
            <p className="body-text text-geo-slate max-w-lg">
              Meet our experienced professionals dedicated to delivering excellence in geospatial and environmental solutions.
            </p>
          </div>

          {/* Department Filter */}
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setFilterDepartment(null)}
              className={`px-4 py-2 rounded-pill text-sm font-medium transition-colors ${
                filterDepartment === null
                  ? 'bg-geo-blue text-white'
                  : 'bg-white text-geo-navy hover:bg-geo-blue/10'
              }`}
            >
              All
            </button>
            {departments.map((dept) => {
              const staff = sampleStaff.find(s => s.department === dept);
              return (
                <button
                  key={dept}
                  onClick={() => setFilterDepartment(dept)}
                  className={`px-4 py-2 rounded-pill text-sm font-medium transition-colors ${
                    filterDepartment === dept
                      ? 'bg-geo-blue text-white'
                      : 'bg-white text-geo-navy hover:bg-geo-blue/10'
                  }`}
                >
                  {staff?.department_display}
                </button>
              );
            })}
          </div>
        </div>

        {/* Stats */}
        <div className="flex flex-wrap gap-8 mb-12">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-geo-blue/10 flex items-center justify-center">
              <Users className="w-5 h-5 text-geo-blue" />
            </div>
            <div>
              <p className="text-2xl font-bold text-geo-navy">{sampleStaff.length}+</p>
              <p className="text-sm text-geo-slate">Team Members</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-lg bg-emerald-500/10 flex items-center justify-center">
              <Award className="w-5 h-5 text-emerald-500" />
            </div>
            <div>
              <p className="text-2xl font-bold text-geo-navy">100+</p>
              <p className="text-sm text-geo-slate">Years Combined Experience</p>
            </div>
          </div>
        </div>

        {/* Staff Grid */}
        <div
          ref={staffGridRef}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
        >
          {filteredStaff.map((staff) => (
            <div
              key={staff.id}
              className="staff-card bg-white rounded-2xl shadow-card overflow-hidden group cursor-pointer hover:shadow-card-hover transition-all duration-300"
              onClick={() => setSelectedStaff(staff)}
            >
              {/* Photo */}
              <div className="relative h-64 bg-gradient-to-br from-geo-sky to-geo-sand overflow-hidden">
                {staff.photo_url ? (
                  <img
                    src={staff.photo_url}
                    alt={staff.full_name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <div className="w-32 h-32 rounded-full bg-white/50 flex items-center justify-center">
                      <span className="text-4xl font-bold text-geo-navy/30">
                        {staff.full_name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  </div>
                )}
                
                {/* Department Badge */}
                <div className="absolute top-4 left-4">
                  <Badge className={`${departmentColors[staff.department] || 'bg-gray-500'} text-white text-xs`}>
                    {staff.department_display}
                  </Badge>
                </div>

                {/* Featured Badge */}
                {staff.is_featured && (
                  <div className="absolute top-4 right-4">
                    <Badge variant="secondary" className="bg-white/90 text-geo-navy text-xs">
                      <Award className="w-3 h-3 mr-1" />
                      Featured
                    </Badge>
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="p-5">
                <h3 className="font-heading font-semibold text-geo-navy text-lg mb-1">
                  {staff.full_name}
                </h3>
                <p className="text-geo-blue text-sm font-medium mb-2">
                  {staff.title_display}
                </p>
                <p className="text-geo-slate text-sm line-clamp-2">
                  {staff.specialization}
                </p>

                {/* Experience */}
                {staff.experience_years && (
                  <div className="mt-3 flex items-center gap-2 text-xs text-geo-slate">
                    <Award className="w-3.5 h-3.5" />
                    {staff.experience_years} years experience
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Staff Detail Dialog */}
      <Dialog open={!!selectedStaff} onOpenChange={() => setSelectedStaff(null)}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="sr-only">Staff Profile</DialogTitle>
          </DialogHeader>
          
          {selectedStaff && (
            <div className="grid md:grid-cols-3 gap-6">
              {/* Photo */}
              <div className="md:col-span-1">
                <div className="aspect-square rounded-xl overflow-hidden bg-gradient-to-br from-geo-sky to-geo-sand">
                  {selectedStaff.photo_url ? (
                    <img
                      src={selectedStaff.photo_url}
                      alt={selectedStaff.full_name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <span className="text-6xl font-bold text-geo-navy/30">
                        {selectedStaff.full_name.split(' ').map(n => n[0]).join('')}
                      </span>
                    </div>
                  )}
                </div>

                {/* Contact Links */}
                <div className="mt-4 flex gap-2">
                  {selectedStaff.email && (
                    <a
                      href={`mailto:${selectedStaff.email}`}
                      className="flex-1 flex items-center justify-center gap-2 p-2 bg-geo-sky rounded-lg text-geo-navy hover:bg-geo-blue hover:text-white transition-colors text-sm"
                    >
                      <Mail className="w-4 h-4" />
                      Email
                    </a>
                  )}
                  {selectedStaff.linkedin_url && (
                    <a
                      href={selectedStaff.linkedin_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 flex items-center justify-center gap-2 p-2 bg-geo-sky rounded-lg text-geo-navy hover:bg-geo-blue hover:text-white transition-colors text-sm"
                    >
                      <Linkedin className="w-4 h-4" />
                      LinkedIn
                    </a>
                  )}
                </div>
              </div>

              {/* Info */}
              <div className="md:col-span-2 space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <Badge className={`${departmentColors[selectedStaff.department] || 'bg-gray-500'} text-white`}>
                      {selectedStaff.department_display}
                    </Badge>
                    {selectedStaff.is_featured && (
                      <Badge variant="secondary">
                        <Award className="w-3 h-3 mr-1" />
                        Featured
                      </Badge>
                    )}
                  </div>
                  <h2 className="font-heading text-2xl font-bold text-geo-navy">
                    {selectedStaff.full_name}
                  </h2>
                  <p className="text-geo-blue font-medium">
                    {selectedStaff.title_display}
                  </p>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-geo-navy mb-1">Specialization</h3>
                  <p className="text-geo-slate text-sm">{selectedStaff.specialization}</p>
                </div>

                {selectedStaff.experience_years && (
                  <div className="flex items-center gap-2 text-sm">
                    <Award className="w-4 h-4 text-geo-blue" />
                    <span className="text-geo-slate">{selectedStaff.experience_years} years professional experience</span>
                  </div>
                )}

                {selectedStaff.bio && (
                  <div>
                    <h3 className="text-sm font-semibold text-geo-navy mb-2">About</h3>
                    <p className="text-geo-slate text-sm leading-relaxed">{selectedStaff.bio}</p>
                  </div>
                )}

                {selectedStaff.qualifications && (
                  <div>
                    <h3 className="text-sm font-semibold text-geo-navy mb-2">Qualifications</h3>
                    <p className="text-geo-slate text-sm">{selectedStaff.qualifications}</p>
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
