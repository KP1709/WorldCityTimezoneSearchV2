import { getGeoapifyCities, type GeoapifyResult } from "@/lib/getCityListData";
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
        queryFn: async () => {
            const params = new URLSearchParams({
                text: query,
                type: "city",
                format: "json",
                limit: "5",
            });
            const response = await fetch(`/.netlify/functions/autocomplete?${params.toString()}`);
            if (!response.ok) throw new Error("Unable to search cities");

            const data = await response.json() as GeoapifyResponse;
            if (!Array.isArray(data.results)) throw new Error("Invalid city search response");
            return getGeoapifyCities(data.results);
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


