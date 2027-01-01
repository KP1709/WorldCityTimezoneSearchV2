import { useQuery } from "@tanstack/react-query";

export const useFlagCodes = () => {
    const { data: flagCodesList, isError, isLoading, } = useQuery({
        queryKey: ['flagCodesList'],
        queryFn: async () => {
            try {
                const response = await fetch('https://flagcdn.com/en/codes.json');
                const flagCodes = await response.json();
                return flagCodes;
            } catch (error) {
                console.error('Error fetching data:', error);
                throw error;
            }
        }
    });

    return { flagCodesList, isError, isLoading };
};