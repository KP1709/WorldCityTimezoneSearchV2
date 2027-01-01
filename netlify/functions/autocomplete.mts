import dotenv from "dotenv";

dotenv.config();

const handler = async (request: Request): Promise<Response> => {
    if (request.method !== "GET") {
        return new Response("Method Not Allowed", {
            status: 405,
            headers: { Allow: "GET" },
        });
    }

    const incomingUrl = new URL(request.url);
    const text = incomingUrl.searchParams.get("text")?.trim();

    if (!text) {
        return Response.json({ error: "Missing 'text' parameter" }, {
            status: 400,
        });
    }

    const apiKey = process.env.VITE_GEOAPI_KEY;
    if (!apiKey) {
        return Response.json({ error: "Geoapify API key is not configured" }, {
            status: 500,
        });
    }

    const geoapifyUrl = new URL("https://api.geoapify.com/v1/geocode/autocomplete");
    incomingUrl.searchParams.forEach((value, key) => {
        if (key !== "apiKey") geoapifyUrl.searchParams.set(key, value);
    });
    geoapifyUrl.searchParams.set("text", text);
    geoapifyUrl.searchParams.set("apiKey", apiKey);

    try {
        const response = await fetch(geoapifyUrl.toString());
        const body = await response.text();

        return new Response(body, {
            status: response.status,
            headers: {
                "Content-Type": response.headers.get("Content-Type") ?? "application/json",
            },
        });
    } catch (error) {
        console.error("Geoapify autocomplete request failed", error);
        return Response.json({ error: "Failed to fetch autocomplete results" }, {
            status: 502,
        });
    }
};

export default handler;