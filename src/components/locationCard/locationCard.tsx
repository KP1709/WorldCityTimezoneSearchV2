import { useState } from "react";
import { DateTime } from "luxon";
import useMapStore from "@/hooks/useMapStore";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import TimeDate from "@/components/locationCard/currentDateTime";
import FlagImage from "@/components/locationCard/flagImage";
import LiveIndicator from "@/components/locationCard/liveIndicator";
import { getFlagImage } from "@/lib/getFlagImage";
import { useFlagCodes } from "@/hooks/useFlagCodes";
import { X } from "lucide-react";

const LocationCard = () => {
    const [showCard, setShowCard] = useState(true);
    const { selectedCity } = useMapStore();
    const { flagCodesList } = useFlagCodes();

    if (!selectedCity) return null;

    const [latitudeString, longitudeString] = selectedCity.coordinates.split(',');
    const latitude = Number(latitudeString);
    const longitude = Number(longitudeString);

    const { flags: { mainFlag, secondaryFlag } } = getFlagImage(selectedCity, flagCodesList);
    const timezone = selectedCity.timezone;
    const cityDateTime = timezone ? DateTime.now().setZone(timezone.name) : null;

    const toggleCard = () => setShowCard((current) => !current);

    if (!showCard) {
        return (
            <Button onClick={toggleCard} className="absolute z-1 bottom-0 -left-2 m-4">
                Show Location Info
            </Button>
        );
    }

    if (!timezone || !cityDateTime?.isValid) {
        return (
            <Card>
                <CardTitle className='text-2xl font-bold'>Unable to determine timezone</CardTitle>
            </Card>
        );
    }

    const regionLabel = selectedCity.state_name ? `${selectedCity.state_name}, ` : "";
    const timezoneAbbreviation = cityDateTime.isInDST
        ? timezone.abbreviation_DST ?? cityDateTime.offsetNameShort
        : timezone.abbreviation_STD ?? cityDateTime.offsetNameShort;

    return (
        <Card className='h-85 mb-1 w-full md:w-80 absolute z-1 bottom-0 left-0 flex-col gap-4 items-center bg-accent border-sidebar-primary'>
            <LiveIndicator />
            <CardTitle className='text-2xl font-bold'>
                <span>
                    <TimeDate timezone={timezone.name} time={true} /> {timezoneAbbreviation}
                </span>
            </CardTitle>
            <CardDescription className='text-md'>
                <TimeDate timezone={timezone.name} time={false} />
            </CardDescription>
            <CardDescription className='text-md'>{timezone.name}</CardDescription>
            <div className='flex justify-between gap-4'>
                <CardDescription className='text-md'>Lat: {latitude.toFixed(3)}</CardDescription>
                <CardDescription className='text-md'>Lng: {longitude.toFixed(3)}</CardDescription>
            </div>
            <CardDescription className='text-md text-center'>
                {selectedCity.ascii_name}, {regionLabel}{selectedCity.country_name_en}
            </CardDescription>
            <div className='flex justify-evenly gap-4'>
                {mainFlag && <FlagImage image={mainFlag} />}
                {secondaryFlag && <FlagImage image={secondaryFlag} />}
            </div>
            <Button onClick={toggleCard} className="absolute top-2 left-1"><X /></Button>
        </Card>
    );
};

export default LocationCard;