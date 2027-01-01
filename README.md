# World City Timezone Search V2
[![Netlify Status](https://api.netlify.com/api/v1/badges/4f47638c-fd95-4996-8720-f372af650bd6/deploy-status)](https://app.netlify.com/projects/kareenapatel-worldcitytimezonesearch2/deploys)

## ⌨️ Tech stack
React / Typescript / Luxon / Shadcn / Tailwind CSS / Mapcn / Zustand / Tanstack Query

## 🍼 Introduction
For a while I've been exploring Shadcn and Tailwind and discovered open source libraries built using Shadcn. I found Mapcn which uses MapLibre. After having built the first World City Timezone Search app through pure CSS, React-leaflet and designing components from scratch, I found an opportunity to improve the application and create a second version. Most of the features still exist but with minor changes and improvements.

## 🛠️ Features
- Search for world cities through Geoapify's autocomplete API
    - Search for a specific city even if there are multiple cities with the same name in one country e.g. San Jose in the Philippines
- Displays city location on map
    - Map is interactive with zoom control for phone and desktop
    - Marker is placed where city is
- Responsive design - for both phone and desktop
- Display current time (which updates every minute)
    - Shows date, timezone, timezone id and location
- Displays main flag for the country the city is in
    - Shows second flag if a region or state does have one
- Light/Dark mode overlay on map - instant theme switching 

- Originally connected a supabase database where cities would be queried from. Then decided to remove this and use a CSV file with the same data given it won't change often. This was imported as a url so it's loaded at runtime. However moved away from this and utilsed Geoapify API for better maintenance. Discovered the CSV file contained villages as well as cities. 

## ⚙️ Netlify
To hide Geoapify API key injected into requests, a Netlify function is used. The 'autocomplete' function proxies city searches to Geoapify. A separate script has been added to package.json to run a netlify dev server and inject it.

## 📚 Resources
- Luxon - https://moment.github.io/luxon/#/
- Shadcn - https://ui.shadcn.com/
- Mapcn - https://www.mapcn.dev/
- Tailwind - https://tailwindcss.com/
- Zustand - https://zustand-demo.pmnd.rs/
- MapLibre - https://maplibre.org/maplibre-gl-js/docs/API/classes/Map/

## 🪣 APIs / Data
- Country flags - https://flagpedia.net/download/api
- Timezone IDs and local time - provided by Geoapify and formatted with Luxon
- World city data - https://www.geoapify.com/geocoding-api/

