import { searchCities } from "@/lib/getCityListData";
import { useQuery } from "@tanstack/react-query";

type UseSearchCityOptions = {
    debouncedQuery: string;
};

export const useSearchCity = ({ debouncedQuery }: UseSearchCityOptions) => {
    const query = debouncedQuery.trim();
    const hasQuery = query.length > 0;

    const { data: results, isError, isFetching } = useQuery({
        queryKey: ["searchCities", query],
        queryFn: ({ signal }) => searchCities(query, signal),
        enabled: hasQuery,
        staleTime: 5 * 60 * 1000,
    });

    return {
        isError: hasQuery && isError ? "Unable to get search results" : null,
        isLoading: hasQuery && isFetching,
        results: hasQuery ? results ?? [] : [],
    };
};


