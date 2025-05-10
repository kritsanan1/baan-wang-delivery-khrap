import { create } from 'zustand';
import type { MapState, PointOfInterest } from '@/types';

export const useMapStore = create<MapState>((set) => ({
  userLocation: null,
  selectedPOI: null,
  pois: [],
  addPOI: (poi) => set((state) => ({ pois: [...state.pois, poi] })),
  setSelectedPOI: (poi) => set({ selectedPOI: poi }),
  setUserLocation: (location) => set({ userLocation: location }),
}));