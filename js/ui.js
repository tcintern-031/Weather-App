const weatherCard = document.getElementById("weatherCard");
const loading = document.getElementById("loading");
const error = document.getElementById("error");

const cityName = document.getElementById("cityName");
const temperature = document.getElementById("temperature");
const condition = document.getElementById("condition");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const feelsLike =
document.getElementById("feelsLike");

const localTime =
document.getElementById("localTime");
const weatherIcon = document.getElementById("weatherIcon");
const forecastContainer =
document.getElementById("forecastContainer");

const suggestions =
document.getElementById("suggestions");
const historyList = document.getElementById("historyList");

export function showLoading() {

    loading.classList.remove("hidden");

    error.classList.add("hidden");

    weatherCard.classList.add("hidden");

    document.getElementById("searchBtn").disabled = true;

    document.getElementById("cityInput").disabled = true;

}

export function hideLoading() {

    loading.classList.add("hidden");

    document.getElementById("searchBtn").disabled = false;

    document.getElementById("cityInput").disabled = false;

}

export function showError(message) {

    loading.classList.add("hidden");

    weatherCard.classList.add("hidden");

    error.innerHTML =

    `❌ ${message}`;

    error.classList.remove("hidden");

}

export function displayWeather(data) {

    error.classList.add("hidden");

    cityName.textContent =
        `${data.location.name}, ${data.location.country}`;

    const unit =
        localStorage.getItem("temperatureUnit") || "C";

    temperature.textContent =
        unit === "C"
            ? `${Math.round(data.current.temp_c)}°C`
            : `${Math.round(data.current.temp_f)}°F`;

    condition.textContent =
        data.current.condition.text;

    humidity.textContent =
        `${data.current.humidity}%`;

    wind.textContent =
        `${data.current.wind_kph} km/h`;

    feelsLike.textContent =
        unit === "C"
            ? `${Math.round(data.current.feelslike_c)}°C`
            : `${Math.round(data.current.feelslike_f)}°F`;

    localTime.textContent =
        data.location.localtime.split(" ")[1];

    weatherIcon.src =
        "https:" + data.current.condition.icon;

    weatherIcon.alt =
        data.current.condition.text;

    weatherCard.classList.remove("hidden");

}

// ===============================
// Render Recent Searches
// ===============================

export function renderHistory(history, onClick){


    historyList.innerHTML = "";

    if(history.length === 0){

        historyList.innerHTML =
        "<li>No recent searches</li>";

        return;
    }

    history.forEach(city=>{

        const li=document.createElement("li");

        li.textContent=city;

        li.addEventListener("click",()=>{

            onClick(city);

        });

        historyList.appendChild(li);

    });

}

export function displayForecast(data){

    forecastContainer.innerHTML = "";

    data.forecast.forecastday.forEach(day=>{

        const date = new Date(day.date);

        const dayName =
        date.toLocaleDateString("en-US",{

            weekday:"short"

        });

        forecastContainer.innerHTML += `

        <div class="forecast-card">

            <h4>${dayName}</h4>

            <img
            src="https:${day.day.condition.icon}"
            alt="icon">

            <p>${day.day.condition.text}</p>

            <strong>

                ${Math.round(day.day.maxtemp_c)}°

                /

                ${Math.round(day.day.mintemp_c)}°

            </strong>

        </div>

        `;

    });

}

export function renderSuggestions(cities,onClick){

    suggestions.innerHTML="";

    cities.forEach(city=>{

        const li=document.createElement("li");

        li.textContent=
        `${city.name}, ${city.country}`;

        li.onclick=()=>{

            suggestions.innerHTML="";

            onClick(city.name);

        };

        suggestions.appendChild(li);

    });

}