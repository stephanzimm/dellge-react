export type PropertyType = 'casa' | 'departamento' | 'duplex' | 'terreno' | 'local' | 'oficina';
export type PropertyStatus = 'available' | 'rented' | 'sold' | 'reserved';
export type OperationType = 'venta' | 'alquiler';

export interface PropertyImage {
  id: string;
  url: string;
  alt: string;
  isPrimary: boolean;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number | null;
  priceType: 'usd' | 'ars' | 'consultar';
  operationType: OperationType;
  propertyType: PropertyType;
  status: PropertyStatus;
  location: {
    neighborhood: string;
    city: string;
    address?: string;
    coordinates?: {
      lat: number;
      lng: number;
    };
  };
  features: {
    bedrooms: number;
    bathrooms: number;
    area: number;
    coveredArea?: number;
    garage?: number;
    floors?: number;
  };
  amenities: string[];
  images: PropertyImage[];
  isFeatured: boolean;
  isOpportunity: boolean;
  agentId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface PropertyFilters {
  operationType?: OperationType;
  propertyType?: PropertyType;
  location?: string;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  status?: PropertyStatus;
}

export interface PropertyFormData {
  title: string;
  description: string;
  price: number | null;
  priceType: 'usd' | 'ars' | 'consultar';
  operationType: OperationType;
  propertyType: PropertyType;
  status: PropertyStatus;
  neighborhood: string;
  city: string;
  address?: string;
  bedrooms: number;
  bathrooms: number;
  area: number;
  coveredArea?: number;
  garage?: number;
  amenities: string[];
  isFeatured: boolean;
  isOpportunity: boolean;
}
