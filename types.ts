
export interface Service {
  name: string;
  description?: string;
}

export interface ServiceCategory {
  title: string;
  icon: string;
  services: Service[];
}

export interface NavItem {
  label: string;
  href: string;
}

export interface AppointmentFormData {
  name: string;
  phone: string;
  email?: string;
  service: string;
  message: string;
}
