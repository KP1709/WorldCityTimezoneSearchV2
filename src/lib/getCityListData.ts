import type { CitiesType, CityTimezone } from "@/types";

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

export const toCity = (result: GeoapifyResult, countryCode: string): CitiesType | null => {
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

export const getGeoapifyCities = (results: GeoapifyResult[]): CitiesType[] =>
    results.flatMap((result) => {
        if (!result.country_code) return [];
        const city = toCity(result, result.country_code);
        return city ? [city] : [];
    });