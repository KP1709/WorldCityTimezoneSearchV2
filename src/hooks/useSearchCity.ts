import { groupGeoapifyCities, type GeoapifyResult } from "@/lib/getCityListData";
import { useQuery } from "@tanstack/react-query";

type UseSearchCityOptions = {
    debouncedQuery: string;
};

type GeoapifyResponse = {
    results: GeoapifyResult[];
};

export const useSearchCity = ({ debouncedQuery }: UseSearchCityOptions) => {
    const query = debouncedQuery.trim();
    const hasQuery = query.length > 0;

    const { data: results, isError, isFetching } = useQuery({
        queryKey: ["searchCities", query],
        queryFn: async ({ signal }) => {
            const apiKey = import.meta.env.VITE_GEOAPI_KEY;
            if (!apiKey) throw new Error("Missing VITE_GEOAPI_KEY");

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
            return groupGeoapifyCities(data.results);
        },
        enabled: hasQuery,
        staleTime: 5 * 60 * 1000,
    });

    return {
        isError: hasQuery && isError ? "Unable to get search results" : null,
        isLoading: hasQuery && isFetching,
        results: hasQuery ? results ?? [] : [],
    };
};


