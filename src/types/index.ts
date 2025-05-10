export interface PointOfInterest {
  id: string;
  name: string;
  description: string;
  category: POICategory;
  coordinates: [number, number];
  address?: string;
  image?: string;
}

export type POICategory = 
  | 'restaurant'
  | 'hotel'
  | 'attraction'
  | 'shopping'
  | 'other';

export interface MapState {
  userLocation: [number, number] | null;
  selectedPOI: PointOfInterest | null;
  pois: PointOfInterest[];
  addPOI: (poi: PointOfInterest) => void;
  setSelectedPOI: (poi: PointOfInterest | null) => void;
  setUserLocation: (location: [number, number]) => void;
}