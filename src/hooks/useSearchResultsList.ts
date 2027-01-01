import { useState } from "react";
import type { CitiesType } from "@/types";

type UseSearchResultsListOptions = {
    query: string;
    items: CitiesType[];
    maxVisibleItems?: number;
};

export const useSearchResultsList = ({ items }: UseSearchResultsListOptions) => {
    const [highlightedIndex, setHighlightedIndex] = useState<number | null>(null);
    const [isOpen, setIsOpen] = useState(false);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLInputElement>) => {
        if (!isOpen || items.length === 0) return;

        if (event.key === "ArrowDown") {
            event.preventDefault();
            setHighlightedIndex((prev) =>
                prev === null || prev === items.length - 1 ? 0 : prev + 1
            );
        }

        if (event.key === "ArrowUp") {
            event.preventDefault();
            setHighlightedIndex((prev) =>
                prev === null || prev === 0 ? items.length - 1 : prev - 1
            );
        }

        if (event.key === "Enter" && highlightedIndex !== null && items.length > 0) {
            event.preventDefault();
            return items[highlightedIndex];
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
        highlightedIndex,
        isOpen,
        setHighlightedIndex,
        setIsOpen,
        handleKeyDown,
        reset,
    };
};
