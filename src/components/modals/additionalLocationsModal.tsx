import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import RadioButtonCardGroup from "@/components/modals/radioButtonCards";
import useMapStore from "@/hooks/useMapStore";
import { getRegionFullName } from "@/lib/getFullRegionName";
import { useFlagCodes } from "@/hooks/useFlagCodes";


const AdditionalLocationsModal = () => {
    const { hasMultipleCities, setHasMultipleCities, selectedCityGrouped: city } = useMapStore();
    const [chosenRegion, setChosenRegion] = useState("");
    const { flagCodesList } = useFlagCodes();

    const handleSubmit = () => {
        if (!city || !chosenRegion) return;

        const selectedCity = city.cities.find((item) => item.place_id === chosenRegion);
        if (!selectedCity) return;

        useMapStore.getState().setSelectedCity(selectedCity);
        setHasMultipleCities(false);
    };

    const options = (city?.cities ?? []).map((item) => ({
        id: item.place_id,
        value: item.place_id,
        label: getRegionFullName(flagCodesList ?? {}, item.state_code, item.country_name_en) || item.state_code || item.name,
    }));

    return (
        <Dialog open={hasMultipleCities} onOpenChange={(open) => { if (!open) setHasMultipleCities(false); }}>
            <DialogContent className="border-sidebar-primary">
                <DialogHeader>
                    <DialogTitle>Multiple cities found</DialogTitle>
                </DialogHeader>
                <DialogDescription></DialogDescription>
                <ScrollArea className="h-fit max-h-[50vh] overflow-y-auto p-1.5">
                    <ScrollBar orientation="vertical" className="bg-sidebar-primary" />
                    <RadioButtonCardGroup
                        options={options}
                        selectedValue={chosenRegion}
                        onValueChange={setChosenRegion}
                        legend="City region"
                        description="Select a region"
                    />
                </ScrollArea>
                <Button onClick={handleSubmit} disabled={!chosenRegion}>Submit</Button>
            </DialogContent>
        </Dialog>
    );
};

export default AdditionalLocationsModal;
