import type { CitiesType, CitiesTypeGrouped } from "@/types";

type GeoapifyResult = {
    place_id?: string;
    name?: string;
    city?: string;
    country_code?: string;
    country?: string;
    state_code?: string;
    state?: string;
    lat?: number;
    lon?: number;
    timezone?: {
        name?: string;
    };
};

type GeoapifyResponse = {
    results: GeoapifyResult[];
};

const normalize = (value: string) => value.trim().toLocaleLowerCase();

const toCity = (result: GeoapifyResult, countryCode: string): CitiesType | null => {
    const { city, country, lat, lon, name: resultName, place_id, state_code } = result;
    const name = resultName ?? city;
    if (!place_id || !name || !country || typeof lat !== "number" || typeof lon !== "number") {
        return null;
    }

    const stateCode = state_code?.split("-").pop();
    return {
        place_id,
        name,
        ascii_name: name,
        country_code: countryCode,
        country_name_en: country,
        state_code: stateCode || result.state || "",
        coordinates: `${result.lat},${result.lon}`,
        timezone: result.timezone?.name ?? "",
    };
};

export const searchCities = async (query: string, signal?: AbortSignal): Promise<CitiesTypeGrouped[]> => {
    const apiKey = import.meta.env.VITE_GEOAPI_KEY;

    const params = new URLSearchParams({
        text: query,
        type: "city",
        format: "json",
        limit: "20",
        apiKey,
    });
    const response = await fetch(
        `https://api.geoapify.com/v1/geocode/autocomplete?${params.toString()}`,
        { signal }
    );
    if (!response.ok) throw new Error("Unable to search cities");

    const data = await response.json() as GeoapifyResponse;
    if (!Array.isArray(data.results)) throw new Error("Invalid city search response");
    const groupedCities = new Map<string, CitiesTypeGrouped>();

    data.results.forEach((result) => {
        const countryCode = result.country_code;
        if (!countryCode) return;
        const city = toCity(result, countryCode);
        if (!city) return;

        const key = `${normalize(city.ascii_name)}|${normalize(city.country_name_en)}`;
        const existingCity = groupedCities.get(key);
        if (existingCity) {
            if (!existingCity.region.includes(city.state_code)) {
                existingCity.region.push(city.state_code);
                existingCity.cities.push(city);
            }
            return;
        }

        groupedCities.set(key, {
            place_id: city.place_id,
            ascii_name: city.ascii_name,
            country_name_en: city.country_name_en,
            region: [city.state_code],
            cities: [city],
        });
    });

    return [...groupedCities.values()];
};