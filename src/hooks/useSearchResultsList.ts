import { useMemo, useState } from "react";
import type { CitiesTypeGrouped } from "@/types";

type UseSearchResultsListOptions = {
    query: string;
    items: CitiesTypeGrouped[];
    maxVisibleItems?: number;
};

export const useSearchResultsList = ({ query, items, maxVisibleItems = 5 }: UseSearchResultsListOptions) => {
    const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);
    const [isOpen, setIsOpen] = useState(false);

    const filteredResults = useMemo(() => {
        if (!query) return [];
        return items.slice(0, maxVisibleItems);
    }, [items, maxVisibleItems, query]);

    const hasMoreResults = items.length > maxVisibleItems;

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (!isOpen || filteredResults.length === 0) return;

        if (event.key === "ArrowDown") {
            event.preventDefault();
            setHighlightedIndex((prev) =>
                prev === null || prev === filteredResults.length - 1 ? 0 : prev + 1
            );
        }

        if (event.key === "ArrowUp") {
            event.preventDefault();
            setHighlightedIndex((prev) =>
                prev === null || prev === 0 ? filteredResults.length - 1 : prev - 1
            );
        }

        if (event.key === "Enter" && highlightedIndex !== null && filteredResults.length > 0) {
            event.preventDefault();
            return filteredResults[highlightedIndex];
        }

        if (event.key === "Escape") {
            setIsOpen(false);
        }

        return undefined;
    };

    const reset = () => {
        setIsOpen(false);
        setHighlightedIndex(null);
    };

    return {
        filteredResults,
        hasMoreResults,
        highlightedIndex,
        isOpen,
        setHighlightedIndex,
        setIsOpen,
        handleKeyDown,
        reset,
    };
};
