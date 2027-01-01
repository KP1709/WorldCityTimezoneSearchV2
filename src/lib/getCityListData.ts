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

const toCity = (result: GeoapifyResult, countryCode: string): CitiesType | null => {
    const { city, country, lat, lon, name, place_id, state_code, state, timezone } = result;
    const { abbreviation_DST, abbreviation_STD, name: timezoneName, offset_DST, offset_DST_seconds, offset_STD, offset_STD_seconds } = timezone ?? {};
    const resultName = name ?? city;

    if (!place_id || !resultName || !country || typeof lat !== "number" || typeof lon !== "number") return null;

    const stateCode = state_code?.split("-").pop();
    return {
        place_id,
        name: resultName,
        ascii_name: resultName,
        country_code: countryCode,
        country_name_en: country,
        state_name: state ?? "",
        state_code: stateCode || state || "",
        coordinates: `${lat},${lon}`,
        timezone: timezoneName
            ? {
                name: timezoneName ?? "",
                offset_STD,
                offset_DST,
                offset_STD_seconds,
                offset_DST_seconds,
                abbreviation_STD,
                abbreviation_DST,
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