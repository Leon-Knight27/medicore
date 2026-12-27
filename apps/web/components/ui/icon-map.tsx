import {
  Accessibility,
  Activity,
  Ambulance,
  Baby,
  BedDouble,
  Bone,
  Brain,
  HeartPulse,
  Microscope,
  Pill,
  ScanLine,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  Video,
} from "lucide-react";
import type { Department, Facility } from "@/lib/types";

export function DepartmentIcon({
  name,
  className,
}: {
  name: Department["iconName"];
  className?: string;
}) {
  switch (name) {
    case "HeartPulse":
      return <HeartPulse className={className} aria-hidden="true" />;
    case "Brain":
      return <Brain className={className} aria-hidden="true" />;
    case "Bone":
      return <Bone className={className} aria-hidden="true" />;
    case "Baby":
      return <Baby className={className} aria-hidden="true" />;
    case "Stethoscope":
      return <Stethoscope className={className} aria-hidden="true" />;
    case "Sparkles":
      return <Sparkles className={className} aria-hidden="true" />;
    case "ScanLine":
      return <ScanLine className={className} aria-hidden="true" />;
    case "Activity":
    default:
      return <Activity className={className} aria-hidden="true" />;
  }
}

export function FacilityIcon({
  name,
  className,
}: {
  name: Facility["iconName"];
  className?: string;
}) {
  switch (name) {
    case "Ambulance":
      return <Ambulance className={className} aria-hidden="true" />;
    case "Microscope":
      return <Microscope className={className} aria-hidden="true" />;
    case "ShieldCheck":
      return <ShieldCheck className={className} aria-hidden="true" />;
    case "MonitorHeart":
      return <HeartPulse className={className} aria-hidden="true" />;
    case "Pill":
      return <Pill className={className} aria-hidden="true" />;
    case "BedDouble":
      return <BedDouble className={className} aria-hidden="true" />;
    case "Video":
      return <Video className={className} aria-hidden="true" />;
    case "Accessibility":
    default:
      return <Accessibility className={className} aria-hidden="true" />;
  }
}
