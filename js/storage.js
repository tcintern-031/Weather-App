// ===============================
// Local Storage Functions
// ===============================

const CITY_KEY = "lastCity";

export function saveCity(city) {

    localStorage.setItem(CITY_KEY, city);
}

export function getSavedCity() {

    return localStorage.getItem(CITY_KEY);
}