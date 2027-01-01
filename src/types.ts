export type latLngType = [number, number];

export type LngLatObj = { lng: number; lat: number; };


export type TimeZoneType = {
    abbreviation: string; //'BST'
    cityName: string;
    countryCode: string;
    countryName: string;
    dst: string;
    formatted: string;
    gmtOffset: number;
    message: string;
    nextAbbreviation: string;
    regionName: string;
    status: string;
    timestamp: number;
    zoneEnd: number;
    zoneName: string;
    zoneStart: number;
};

export type CityMarkerInfo = {
    city: string;
    country: string;
    latitude: number;
    longitude: number;
    timezone: string;
};

export type CitiesType = {
    place_id: string;
    name: string;
    ascii_name: string;
    country_code: string;
    country_name_en: string;
    state_code: string;
    coordinates: string;
    timezone: string;
};

export type CitiesTypeGrouped = {
    place_id: string;
    ascii_name: string;
    country_name_en: string;
    region: string[];
    cities: CitiesType[];
};

