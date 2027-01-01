import { useState, useEffect, useRef } from "react";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import useDebounce from "@/hooks/useDebounce";
import useMapStore from "@/hooks/useMapStore";
import { useSearchCity } from "@/hooks/useSearchCity";
import { useSearchResultsList } from "@/hooks/useSearchResultsList";
import { Search, X } from "lucide-react";

const NO_SEARCH_ITEMS_SHOWN = 5;

const SearchBar = () => {
    const [query, setQuery] = useState("");
    const containerRef = useRef<HTMLDivElement>(null);
    const { setSelectedCity, setSelectedCityGrouped, setHasMultipleCities, setHasManyResults, setCityName } = useMapStore();

    const debouncedQuery = useDebounce(query, 200);
    const { isError, isLoading, results } = useSearchCity({ debouncedQuery });
    const {
        filteredResults,
        hasMoreResults,
        highlightedIndex,
        isOpen,
        setHighlightedIndex,
        setIsOpen,
        handleKeyDown,
        reset,
    } = useSearchResultsList({
        query,
        items: query === debouncedQuery ? results : [],
        maxVisibleItems: NO_SEARCH_ITEMS_SHOWN,
    });

    useEffect(() => {
        if (hasMoreResults) setCityName(query);
    }, [hasMoreResults, query, setCityName]);

    const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
        const selectedResult = handleKeyDown(e);

        if (selectedResult) {
            e.preventDefault();
            selectItem(selectedResult);
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const nextQuery = e.target.value;
        setQuery(nextQuery);
        setIsOpen(nextQuery.length > 0);
        setHighlightedIndex(0);
    };

    const clearSearch = () => {
        setQuery("");
        reset();
    };

    const selectItem = (item: (typeof results)[number]) => {
        setQuery(item.ascii_name);
        setIsOpen(false);

        if (item.cities.length === 1) {
            setSelectedCity(item.cities[0]);
        }
        else if (item.cities.length > 1) {
            setHasMultipleCities(true);
            setSelectedCityGrouped({
                place_id: item.place_id,
                ascii_name: item.ascii_name,
                country_name_en: item.country_name_en,
                region: item.region,
                cities: item.cities,
            });
        }
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, [setIsOpen]);

    return (
        <div ref={containerRef} className="w-60 absolute max-w-sm z-1 sm:w-full top-2 left-1 rounded-md shadow-md">
            <Search aria-hidden="true" className="text-muted-foreground bg-accent pointer-events-none absolute top-1/2 left-3 z-10 size-4 -translate-y-1/2" />
            <Input
                type="text"
                placeholder="Search city..."
                value={query}
                onChange={handleChange}
                onKeyDown={handleInputKeyDown}
                className="bg-accent border-sidebar-primary pl-9 pr-9 dark:bg-accent!"
            />
            {query && (
                <button
                    type="button"
                    aria-label="Clear search"
                    onClick={clearSearch}
                    className="text-muted-foreground hover:text-foreground absolute top-1/2 right-3 z-10 -translate-y-1/2 cursor-pointer"
                >
                    <X aria-hidden="true" className="size-4" />
                </button>
            )}

            {isError && (
                <Card className="absolute mt-2 w-full h-fit p-2 shadow-lg z-10">
                    <p className="text-red-500">{isError}</p>
                </Card>
            )}
            {isLoading && (
                <Card className="absolute mt-2 w-full h-fit p-2 shadow-lg z-10">
                    <p>Loading...</p>
                </Card>
            )}
            {(isOpen && filteredResults.length > 0 && !isError) && (
                <Card className="absolute mt-2 w-full h-fit p-2 shadow-lg border-sidebar-primary z-10">
                    <ul className="space-y-1">
                        {filteredResults.map((city, index) => {
                            if (!city) return null;
                            return (
                                <li
                                    key={city.place_id}
                                    className={`cursor-pointer rounded-md px-2 py-1 ${index === highlightedIndex ? "bg-muted" : "hover:bg-muted"}`}
                                    onMouseEnter={() => setHighlightedIndex(index)}
                                    onClick={() => selectItem(city)}
                                >
                                    {city.ascii_name} - {""}
                                    {city.country_name_en}
                                </li>
                            );
                        })}
                        {hasMoreResults && (
                            <li
                                className="cursor-pointer rounded-md px-2 py-1"
                                onMouseEnter={() => setHighlightedIndex(0)}
                                onClick={() => setHasManyResults(true)}
                            >
                                Show more
                            </li>
                        )}
                        {results.length > 0 && (
                            <li className="text-xs text-muted-foreground mt-2">
                                <span>City data provided by <a className='text-sidebar-primary underline' href='https://www.geoapify.com/'>Geoapify</a>.</span>
                            </li>
                        )}
                    </ul>
                </Card>
            )}
        </div>
    );
};

export default SearchBar;