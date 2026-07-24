import {
    getWeather,
    searchCities
} from "./api.js";
import {

saveCity,
getSavedCity,

saveHistory,
getHistory,
clearHistory,

saveUnit,
getUnit

} from "./storage.js";

import {

    showLoading,
    hideLoading,
    showError,
    displayWeather,
displayForecast,
renderSuggestions,
    renderHistory

} from "./ui.js";

import { loadTheme } from "./theme.js";

const cityInput =
    document.getElementById("cityInput");

const searchBtn =
    document.getElementById("searchBtn");

    let debounce;

    const unitToggle =

document.getElementById("unitToggle");

async function searchWeather() {

    const city = cityInput.value.trim();

    if (!city) {

        showError("Please enter a city name.");

        return;
    }

    showLoading();

    try {

        const data = await getWeather(city);

        displayWeather(data);
        displayForecast(data);

saveCity(city);

saveHistory(city);

renderHistory(
    getHistory(),
    loadCity
);

    } catch (err) {

        showError(err.message);

    } finally {

        hideLoading();
    }
}

async function loadCity(city){

    cityInput.value = city;

    searchWeather();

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

window.addEventListener("DOMContentLoaded",()=>{

    loadTheme();
    unitToggle.textContent =

`°${getUnit()}`;    

    renderHistory(

        getHistory(),

        loadCity

    );

    const savedCity =
        getSavedCity();

    if(savedCity){

        cityInput.value =
            savedCity;

        searchWeather();
    }

});

document

.getElementById("clearHistory")

.addEventListener("click",()=>{

    clearHistory();

    renderHistory([],loadCity);

});

unitToggle.textContent =

`°${getUnit()}`;

unitToggle.addEventListener("click",()=>{

    const newUnit =

    getUnit()==="C"

    ? "F"

    : "C";

    saveUnit(newUnit);

    unitToggle.textContent=

    `°${newUnit}`;

    if(cityInput.value){

        searchWeather();

    }

});

cityInput.addEventListener("input",()=>{

    clearTimeout(debounce);

    debounce=setTimeout(async()=>{

        const value=
        cityInput.value.trim();

        if(value.length<2){

            renderSuggestions([],()=>{});

            return;

        }

        const cities=
        await searchCities(value);

        renderSuggestions(cities,(city)=>{

            cityInput.value=city;

            searchWeather();

        });

    },400);

});