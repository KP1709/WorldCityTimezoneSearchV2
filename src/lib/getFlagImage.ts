import type { CitiesType } from '../types';

export const getFlagImage = (chosenCity: CitiesType, flagCodesList: Record<string, string> | undefined) => {
    const { country_code, state_code } = chosenCity;

    const FLAGSIZE = 'h40';
    if (!flagCodesList) return { flags: { mainFlag: '', secondaryFlag: '' } };

    const mainFlagCode = country_code.toLowerCase();
    const secondaryFlagCode = `${country_code.toLowerCase()}-${state_code.toLowerCase()}`;

    let mainFlag = '';
    let secondaryFlag = '';

    if (mainFlagCode in flagCodesList) {
        mainFlag = `https://flagcdn.com/${FLAGSIZE}/${mainFlagCode}.png`;
    }

    if (secondaryFlagCode in flagCodesList) {
        secondaryFlag = `https://flagcdn.com/${FLAGSIZE}/${secondaryFlagCode}.png`;
    }

    // Washington DC flag doesn't actually appear in flag CDN (should be different flag to Washington)
    if (state_code === 'DC') {
        secondaryFlag = `https://flagcdn.com/${FLAGSIZE}/us-wa.png`;
    }

    return { flags: { mainFlag, secondaryFlag } };
};

