
import React from 'react';
import { 
  Wrench, 
  Car, 
  Paintbrush, 
  Sparkles, 
  ShieldCheck, 
  Settings, 
  Zap, 
  Timer, 
  Award,
  CircleCheckBig
} from 'lucide-react';
import { NavItem, ServiceCategory } from './types';

export const BUSINESS_INFO = {
  name: "Farooq Auto Care",
  phone: "+92 311 22 22 791",
  email: "farooqautocare@gmail.com",
  address: "Street 11, G12, Islamabad, Pakistan",
  hours: "Everyday, 8:00 AM – 8:00 PM",
  whatsapp: "https://wa.me/923112222791"
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "#home" },
  { label: "Services", href: "#services" },
  { label: "Why Choose Us", href: "#why-choose-us" },
  { label: "Offers", href: "#offers" },
  { label: "Contact", href: "#contact" }
];

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    title: "Mechanical & Repair",
    icon: "Wrench",
    services: [
      { name: "Engine Repair & Overhaul" },
      { name: "Oil & Filter Change" },
      { name: "Suspension & Brake Service" },
      { name: "Clutch & Gearbox Repair" },
      { name: "Car Scanning & Diagnostics" },
      { name: "AC Service" }
    ]
  },
  {
    title: "Bodywork Repair",
    icon: "Car",
    services: [
      { name: "Dent & Scratch Removal" },
      { name: "Accident & Body Repair" },
      { name: "Bumper, Fender & Door Repair" },
      { name: "Frame Alignment & Welding" }
    ]
  },
  {
    title: "Paint Services",
    icon: "Paintbrush",
    services: [
      { name: "Full Body & Spot Paint" },
      { name: "Metallic & Two-Tone Paint" },
      { name: "Clear Coat & Color Matching" }
    ]
  },
  {
    title: "Detailing & Car Care",
    icon: "Sparkles",
    services: [
      { name: "Interior & Deep Shampoo" },
      { name: "Exterior Wash & Polish" },
      { name: "Scratch Buffing" },
      { name: "Headlight Restoration" },
      { name: "Ceramic Coating" }
    ]
  },
  {
    title: "Premium Services",
    icon: "Award",
    services: [
      { name: "Car Inspection" },
      { name: "Car Modification Support" },
      { name: "Rim & Underbody Cleaning" },
      { name: "Glass / Windshield Replacement" },
      { name: "Door Alignment & Locks" }
    ]
  }
];

export const WHY_CHOOSE_US = [
  "Certified and experienced technicians",
  "Transparent pricing — no hidden fees",
  "High-quality OEM & aftermarket parts",
  "Fast turnaround with honest diagnostics",
  "All services under one roof"
];
