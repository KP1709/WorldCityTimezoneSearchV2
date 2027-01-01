export type latLngType = [number, number];

export type LngLatObj = { lng: number; lat: number; };


export type CityMarkerInfo = {
    city: string;
    country: string;
    latitude: number;
    longitude: number;
    timezone: string;
};

export type CityTimezone = {
    name: string;
    offset_STD?: string;
    offset_DST?: string;
    offset_STD_seconds?: number;
    offset_DST_seconds?: number;
    abbreviation_STD?: string;
    abbreviation_DST?: string;
};

export type CitiesType = {
    place_id: string;
    name: string;
    ascii_name: string;
    country_code: string;
    country_name_en: string;
    state_name: string;
    state_code: string;
    coordinates: string;
    timezone: CityTimezone | null;
};

export type CitiesTypeGrouped = {
    place_id: string;
    ascii_name: string;
    country_name_en: string;
    region: string[];
    cities: CitiesType[];
};

