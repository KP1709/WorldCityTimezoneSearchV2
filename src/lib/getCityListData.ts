import type { CitiesType, CitiesTypeGrouped, CityTimezone } from "@/types";

export type GeoapifyResult = {
    place_id?: string;
    name?: string;
    city?: string;
    country_code?: string;
    country?: string;
    state_code?: string;
    state?: string;
    lat?: number;
    lon?: number;
    timezone?: Partial<CityTimezone>;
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
        state_name: result.state ?? "",
        state_code: stateCode || result.state || "",
        coordinates: `${result.lat},${result.lon}`,
        timezone: result.timezone?.name
            ? {
                name: result.timezone.name,
                offset_STD: result.timezone.offset_STD,
                offset_DST: result.timezone.offset_DST,
                offset_STD_seconds: result.timezone.offset_STD_seconds,
                offset_DST_seconds: result.timezone.offset_DST_seconds,
                abbreviation_STD: result.timezone.abbreviation_STD,
                abbreviation_DST: result.timezone.abbreviation_DST,
            }
            : null,
    };
};

export const groupGeoapifyCities = (results: GeoapifyResult[]): CitiesTypeGrouped[] => {
    const groupedCities = new Map<string, CitiesTypeGrouped>();

    results.forEach((result) => {
        if (!result.country_code) return;

        const city = toCity(result, result.country_code);
        if (!city) return;
        const { place_id, ascii_name, country_name_en, state_code } = city;

        const key = `${normalize(ascii_name)}|${normalize(country_name_en)}`;
        const existingCity = groupedCities.get(key);
        if (existingCity) {
            if (!existingCity.region.includes(state_code)) {
                existingCity.region.push(state_code);
                existingCity.cities.push(city);
            }
            return;
        }

        groupedCities.set(key, {
            place_id: place_id,
            ascii_name: ascii_name,
            country_name_en: country_name_en,
            region: [state_code],
            cities: [city],
        });
    });

    return [...groupedCities.values()];
};