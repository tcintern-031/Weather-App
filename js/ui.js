const weatherCard = document.getElementById("weatherCard");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const weatherIcon = document.getElementById("weatherIcon");

export function showLoading() {

    loading.classList.remove("hidden");
    error.classList.add("hidden");
    weatherCard.classList.add("hidden");
}

export function hideLoading() {

    loading.classList.add("hidden");
}

export function showError(message) {

    error.textContent = message;
    error.classList.remove("hidden");
    weatherCard.classList.add("hidden");
}

export function displayWeather(data) {

    cityName.textContent =
        `${data.location.name}, ${data.location.country}`;

    temperature.textContent =
        `${Math.round(data.current.temp_c)}°C`;

    condition.textContent =
        data.current.condition.text;

    humidity.textContent =
        `Humidity : ${data.current.humidity}%`;

    wind.textContent =
        `Wind : ${data.current.wind_kph} km/h`;

    weatherIcon.src =
        "https:" + data.current.condition.icon;

    weatherCard.classList.remove("hidden");
}