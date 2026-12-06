
import { destinations } from "../data/destinations.mjs";

// Display the current year
const currentYear = document.querySelector("#current-year");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}

// Display the last modified date
const lastModified = document.querySelector("#last-modified");

if (lastModified) {
    lastModified.textContent = document.lastModified;
}

// Display featured destinations
const featuredContainer = document.querySelector("#featured-destinations");

if (featuredContainer) {
    const featuredDestinations = destinations.slice(0, 3);

    featuredContainer.innerHTML = featuredDestinations.map(destination => `
        <article class="destination-card">
            <img
                src="${destination.image}"
                alt="${destination.name}"
                loading="lazy"
                width="400"
                height="250"
            >

            <div class="destination-card-content">
                <h3>${destination.name}</h3>
                <p class="destination-location">
                    ${destination.municipality}, Zambales
                </p>
                <p>${destination.description}</p>
                <span class="destination-category">
                    ${destination.category}
                </span>
            </div>
        </article>
    `).join("");
}


// =================================
// CURRENT WEATHER - OPEN-METEO API
// =================================

const weatherContainer = document.querySelector("#weather-container");

async function getWeather() {
    if (!weatherContainer) return;

    try {
        const latitude = 15.327;
        const longitude = 119.978;

        const weatherURL =
            `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m&timezone=Asia%2FManila`;

        const response = await fetch(weatherURL);

        if (!response.ok) {
            throw new Error("Unable to retrieve weather information.");
        }

        const data = await response.json();
        const current = data.current;

        const weatherDescriptions = {
            0: "Clear sky",
            1: "Mainly clear",
            2: "Partly cloudy",
            3: "Overcast",
            45: "Foggy",
            48: "Depositing rime fog",
            51: "Light drizzle",
            53: "Moderate drizzle",
            55: "Dense drizzle",
            61: "Slight rain",
            63: "Moderate rain",
            65: "Heavy rain",
            71: "Slight snowfall",
            73: "Moderate snowfall",
            75: "Heavy snowfall",
            80: "Rain showers",
            81: "Moderate rain showers",
            82: "Violent rain showers",
            95: "Thunderstorm",
            96: "Thunderstorm with hail",
            99: "Thunderstorm with heavy hail"
        };

        const description =
            weatherDescriptions[current.weather_code] || "Weather information unavailable";

        weatherContainer.innerHTML = `
            <h3>Iba, Zambales</h3>
            <p class="weather-temperature">
                ${current.temperature_2m}°C
            </p>
            <p class="weather-description">${description}</p>
            <p>Feels Like: ${current.apparent_temperature}°C</p>
            <p>Humidity: ${current.relative_humidity_2m}%</p>
            <p>Wind Speed: ${current.wind_speed_10m} km/h</p>
            <p class="weather-updated">
                Updated: ${current.time.replace("T", " ")}
            </p>
        `;

    } catch (error) {
        console.error("Weather API error:", error);

        weatherContainer.innerHTML = `
            <p>Weather information is currently unavailable.</p>
            <p>Please try again later.</p>
        `;
    }
}

getWeather();
