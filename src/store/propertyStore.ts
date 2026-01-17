import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Property, PropertyFilters, PropertyFormData } from '../types/property';
import { mockProperties } from '../data/mockProperties';

interface PropertyState {
  properties: Property[];
  filters: PropertyFilters;

  // Actions
  setFilters: (filters: PropertyFilters) => void;
  clearFilters: () => void;
  addProperty: (data: PropertyFormData, images: string[]) => Property;
  updateProperty: (id: string, data: Partial<PropertyFormData>) => void;
  deleteProperty: (id: string) => void;
  toggleFeatured: (id: string) => void;
  toggleOpportunity: (id: string) => void;
  updatePropertyStatus: (id: string, status: Property['status']) => void;

  // Selectors
  getFilteredProperties: () => Property[];
  getFeaturedProperties: () => Property[];
  getOpportunities: () => Property[];
  getPropertyById: (id: string) => Property | undefined;
}

export const usePropertyStore = create<PropertyState>()(
  persist(
    (set, get) => ({
      properties: mockProperties,
      filters: {},

      setFilters: (filters) => set({ filters }),

      clearFilters: () => set({ filters: {} }),

      addProperty: (data, images) => {
        const newProperty: Property = {
          id: Date.now().toString(),
          title: data.title,
          description: data.description,
          price: data.price,
          priceType: data.priceType,
          operationType: data.operationType,
          propertyType: data.propertyType,
          status: data.status,
          location: {
            neighborhood: data.neighborhood,
            city: data.city,
            address: data.address,
          },
          features: {
            bedrooms: data.bedrooms,
            bathrooms: data.bathrooms,
            area: data.area,
            coveredArea: data.coveredArea,
            garage: data.garage,
          },
          amenities: data.amenities,
          images: images.map((url, index) => ({
            id: `${Date.now()}-${index}`,
            url,
            alt: data.title,
            isPrimary: index === 0,
          })),
          isFeatured: data.isFeatured,
          isOpportunity: data.isOpportunity,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        };

        set((state) => ({
          properties: [newProperty, ...state.properties],
        }));

        return newProperty;
      },

      updateProperty: (id, data) => {
        set((state) => ({
          properties: state.properties.map((property) =>
            property.id === id
              ? {
                  ...property,
                  ...data,
                  location: data.neighborhood || data.city || data.address
                    ? {
                        ...property.location,
                        neighborhood: data.neighborhood ?? property.location.neighborhood,
                        city: data.city ?? property.location.city,
                        address: data.address ?? property.location.address,
                      }
                    : property.location,
                  features: data.bedrooms !== undefined || data.bathrooms !== undefined || data.area !== undefined
                    ? {
                        ...property.features,
                        bedrooms: data.bedrooms ?? property.features.bedrooms,
                        bathrooms: data.bathrooms ?? property.features.bathrooms,
                        area: data.area ?? property.features.area,
                        coveredArea: data.coveredArea ?? property.features.coveredArea,
                        garage: data.garage ?? property.features.garage,
                      }
                    : property.features,
                  updatedAt: new Date().toISOString(),
                }
              : property
          ),
        }));
      },

      deleteProperty: (id) => {
        set((state) => ({
          properties: state.properties.filter((property) => property.id !== id),
        }));
      },

      toggleFeatured: (id) => {
        set((state) => ({
          properties: state.properties.map((property) =>
            property.id === id
              ? { ...property, isFeatured: !property.isFeatured, updatedAt: new Date().toISOString() }
              : property
          ),
        }));
      },

      toggleOpportunity: (id) => {
        set((state) => ({
          properties: state.properties.map((property) =>
            property.id === id
              ? { ...property, isOpportunity: !property.isOpportunity, updatedAt: new Date().toISOString() }
              : property
          ),
        }));
      },

      updatePropertyStatus: (id, status) => {
        set((state) => ({
          properties: state.properties.map((property) =>
            property.id === id
              ? { ...property, status, updatedAt: new Date().toISOString() }
              : property
          ),
        }));
      },

      getFilteredProperties: () => {
        const { properties, filters } = get();

        return properties.filter((property) => {
          if (filters.operationType && property.operationType !== filters.operationType) {
            return false;
          }
          if (filters.propertyType && property.propertyType !== filters.propertyType) {
            return false;
          }
          if (filters.location && !property.location.neighborhood.toLowerCase().includes(filters.location.toLowerCase()) && !property.location.city.toLowerCase().includes(filters.location.toLowerCase())) {
            return false;
          }
          if (filters.bedrooms && property.features.bedrooms < filters.bedrooms) {
            return false;
          }
          if (filters.maxPrice && property.price && property.price > filters.maxPrice) {
            return false;
          }
          if (filters.status && property.status !== filters.status) {
            return false;
          }
          return true;
        });
      },

      getFeaturedProperties: () => {
        const { properties } = get();
        return properties.filter((property) => property.isFeatured && property.status === 'available');
      },

      getOpportunities: () => {
        const { properties } = get();
        return properties.filter((property) => property.isOpportunity && property.status === 'available');
      },

      getPropertyById: (id) => {
        const { properties } = get();
        return properties.find((property) => property.id === id);
      },
    }),
    {
      name: 'dellge-properties',
      partialize: (state) => ({ properties: state.properties }),
    }
  )
);
