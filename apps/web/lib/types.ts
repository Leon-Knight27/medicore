export type DepartmentId =
  | "cardiology"
  | "neurology"
  | "orthopedics"
  | "pediatrics"
  | "gynecology"
  | "dermatology"
  | "diagnostics"
  | "general-medicine";

export type ServiceCategory =
  | "Consultation"
  | "Diagnostics"
  | "Imaging"
  | "Day Care"
  | "Preventive";

export interface Department {
  id: DepartmentId;
  name: string;
  shortName: string;
  description: string;
  highlight: string;
  specialistsCount: number;
  opdWing: string;
  iconName:
    | "HeartPulse"
    | "Brain"
    | "Bone"
    | "Baby"
    | "Stethoscope"
    | "Sparkles"
    | "ScanLine"
    | "Activity";
  featured?: boolean;
}

export interface Doctor {
  id: string;
  slug: string;
  name: string;
  initials: string;
  title: string;
  departmentId: DepartmentId;
  departmentName: string;
  qualifications: string;
  experienceYears: number;
  consultationFee: number;
  followUpFee: number;
  languages: string[];
  availableDays: string[];
  nextAvailableLabel: string;
  availabilityStatus: "Available Today" | "Next Slot Tomorrow" | "This Week";
  slots: string[];
  bio: string;
  focusAreas: string[];
  rating: number;
  reviewsCount: number;
  avatarTone: "navy" | "teal" | "slate" | "blue";
  featured?: boolean;
}

export interface MedicalService {
  id: string;
  slug: string;
  name: string;
  departmentId: DepartmentId;
  departmentName: string;
  category: ServiceCategory;
  description: string;
  durationMinutes: number;
  price: number;
  priceNote: string;
  preparation: string;
  reportTurnaround?: string;
  popular?: boolean;
}

export type PricingCategory =
  | "Consultations"
  | "Lab & Pathology"
  | "Imaging & Radiology"
  | "Day-Care Procedures";

export interface PricingItem {
  id: string;
  code: string;
  name: string;
  department: string;
  category: PricingCategory;
  price: number;
  notes: string;
  turnaround: string;
}

export interface HealthPackage {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  price: number;
  regularValue: number;
  testsCount: number;
  durationHours: string;
  recommendedFor: string;
  highlights: string[];
  featured?: boolean;
}

export interface Facility {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName:
    | "Ambulance"
    | "Microscope"
    | "ShieldCheck"
    | "MonitorHeart"
    | "Pill"
    | "BedDouble"
    | "Video"
    | "Accessibility";
  metric: string;
}

export interface PricingFaq {
  id: string;
  question: string;
  answer: string;
}

export interface HospitalProfile {
  tenantId: string;
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  addressLine1: string;
  addressLine2: string;
  cityRegion: string;
  emergencyPhone: string;
  appointmentPhone: string;
  email: string;
  opdHours: string;
  emergencyHours: string;
  diagnosticsHours: string;
  licenseNote: string;
}
