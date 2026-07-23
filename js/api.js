import { API_KEY, BASE_URL } from "./config.js";

export async function getWeather(city) {

    const url =
        `${BASE_URL}?key=${API_KEY}&q=${city}&aqi=no`;

    const response = await fetch(url);

    const data = await response.json();

    if (!response.ok) {

        throw new Error(data.error.message);
    }

    return data;
}