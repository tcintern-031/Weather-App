// ===============================
// Local Storage Keys
// ===============================

const CITY_KEY = "lastCity";
const HISTORY_KEY = "history";
const UNIT_KEY = "temperatureUnit";

// ===============================
// Last Searched City
// ===============================

export function saveCity(city) {

    localStorage.setItem(CITY_KEY, city);
}

export function getSavedCity() {

    return localStorage.getItem(CITY_KEY);
}

// ===============================
// Recent Search History
// ===============================

export function saveHistory(city) {

    let history =
        JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];

    city = city.trim();

    // Remove duplicate city

    history = history.filter(item =>
        item.toLowerCase() !== city.toLowerCase()
    );

    // Add newest city at top

    history.unshift(city);

    // Keep only last 5

    history = history.slice(0,5);

    localStorage.setItem(
        HISTORY_KEY,
        JSON.stringify(history)
    );
}

export function getHistory() {

    return JSON.parse(
        localStorage.getItem(HISTORY_KEY)
    ) || [];
}

export function clearHistory() {

    localStorage.removeItem(HISTORY_KEY);
}

// ===============================
// Temperature Unit
// ===============================

export function saveUnit(unit){

    localStorage.setItem(

        UNIT_KEY,

        unit

    );

}

export function getUnit(){

    return localStorage.getItem(

        UNIT_KEY

    ) || "C";

}