import { getWeather } from "./api.js";

import { saveCity, getSavedCity } from "./storage.js";

import {
    showLoading,
    hideLoading,
    showError,
    displayWeather
} from "./ui.js";

import { loadTheme } from "./theme.js";

const cityInput =
    document.getElementById("cityInput");

const searchBtn =
    document.getElementById("searchBtn");

async function searchWeather() {

    const city = cityInput.value.trim();

    if (!city) {

        showError("Please enter a city name.");

        return;
    }

    showLoading();

    searchBtn.disabled = true;

    try {

        const data = await getWeather(city);

        displayWeather(data);

        saveCity(city);

    } catch (err) {

        showError(err.message);

    } finally {

        hideLoading();

        searchBtn.disabled = false;
    }
}

searchBtn.addEventListener(
    "click",
    searchWeather
);

cityInput.addEventListener("keydown", (e) => {

    if (e.key === "Enter") {

        searchWeather();
    }
});

window.addEventListener("DOMContentLoaded", async () => {

    loadTheme();

    const savedCity = getSavedCity();

    if (savedCity) {

        cityInput.value = savedCity;

        searchWeather();
    }
});