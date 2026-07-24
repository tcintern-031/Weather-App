import { API_KEY, BASE_URL } from "./config.js";

export async function getWeather(city) {

    const url =
        `${BASE_URL}?key=${API_KEY}&q=${city}&days=3&aqi=no&alerts=no`;

    const response = await fetch(url);

    const data = await response.json();

    if (!response.ok) {

        throw new Error(data.error.message);

    }

    return data;
}

// ===============================
// Search Suggestions
// ===============================

export async function searchCities(query) {

    if (!query) return [];

    const response = await fetch(
        `https://api.weatherapi.com/v1/search.json?key=${API_KEY}&q=${query}`
    );

    return await response.json();

}