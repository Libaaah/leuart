

export interface Project {
  id: string;
  mainImage: string;
  gallery: string[];
  title: string;
  description: string;
  challenge: string;
  solution: string;
  location: string;
  year: string;
}

export interface NavItem {
  label: string;
  href: string;
}
