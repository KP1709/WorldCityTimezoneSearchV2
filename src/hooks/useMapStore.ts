import { create } from 'zustand';
import type { CitiesType } from '@/types';

interface MapStore {
    isRecentre: boolean;
    setIsRecentre: (value: boolean) => void;

    currentZoomLevel: number;
    setCurrentZoomLevel: (value: number) => void;

    selectedCity: CitiesType | null;
    setSelectedCity: (city: CitiesType | null) => void;

}

const useMapStore = create<MapStore>((set) => ({
    isRecentre: true,
    setIsRecentre: (value) => set({ isRecentre: !value }),

    currentZoomLevel: 2,
    setCurrentZoomLevel: (value) => set({ currentZoomLevel: value }),

    selectedCity: null,
    setSelectedCity: (city) => set({ selectedCity: city }),

}));

export default useMapStore;