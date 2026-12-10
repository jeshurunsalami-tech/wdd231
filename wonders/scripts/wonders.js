import { categories } from "../data/products.mjs";

// Navigation Menu

const menuButton = document.querySelector("#menu-button");
const primaryNavigation = document.querySelector("#primary-navigation");

if (menuButton && primaryNavigation) {
    menuButton.addEventListener("click", () => {
        primaryNavigation.classList.toggle("open");
    });
}


// Current Year

const currentYear = document.querySelector("#current-year");
if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


// Last Modification

const lastModification = document.querySelector("#last-modification");
if (lastModification) {
    lastModification.textContent = document.lastModified;
}


// Welcome Message

const welcomeMessage = document.querySelector("#welcome-message");

if (welcomeMessage) {
    const lastVisit = localStorage.getItem("wondersLastVisit");
    const currentVisit = Date.now();

    if (!lastVisit) {
        welcomeMessage.textContent = "Welcome to WONDERS! We are happy to have you here.";
    } else {
        const timeDifference = currentVisit - Number(lastVisit);
        const daysDifference = Math.floor(timeDifference / (1000 * 60 * 60 * 24));

        if (daysDifference === 0) {
            welcomeMessage.textContent = "Welcome back to WONDERS! We are happy to see you again.";
        } else {
            welcomeMessage.textContent = `Welcome back to WONDERS! Your last visit was ${daysDifference} days ago.`;
        }
    }

    localStorage.setItem("wondersLastVisit", currentVisit);
}


// Weather Information

const API_KEY = "6336ab174ac76b31d9e2a0b1d25ed363";
const CITY_ID = "2365267";

const currentWeatherURL =
    `https://api.openweathermap.org/data/2.5/weather?id=${CITY_ID}&units=metric&appid=${API_KEY}`;

const forecastURL =
    `https://api.openweathermap.org/data/2.5/forecast?id=${CITY_ID}&units=metric&appid=${API_KEY}`;

const currentWeather = document.querySelector("#current-weather");
const weatherForecast = document.querySelector("#weather-forecast");

async function getWeather() {
    try {
        const [currentResponse, forecastResponse] = await Promise.all([
            fetch(currentWeatherURL),
            fetch(forecastURL)
        ]);

        if (!currentResponse.ok || !forecastResponse.ok) {
            throw new Error("Unable to retrieve weather data.");
        }

        const currentData = await currentResponse.json();
        const forecastData = await forecastResponse.json();

        displayCurrentWeather(currentData);
        displayForecast(forecastData);

    } catch (error) {
        console.error("Weather error:", error);

        currentWeather.textContent = "Weather unavailable";
        weatherForecast.textContent = "Forecast unavailable";
    }
}

function displayCurrentWeather(data) {
    currentWeather.innerHTML = `
        <h2>Current Weather</h2>
        <p>Temperature: ${Math.round(data.main.temp)} °C</p>
        <p>Condition: ${data.weather[0].description}</p>
    `;
}

function displayForecast(data) {
    weatherForecast.innerHTML = "";

    const dailyForecasts = {};

    data.list.forEach((forecast) => {
        const localDate = new Date(
            (forecast.dt + data.city.timezone) * 1000
        );

        const dateKey = localDate.toISOString().split("T")[0];

        if (!dailyForecasts[dateKey]) {
            dailyForecasts[dateKey] = [];
        }

        dailyForecasts[dateKey].push({
            forecast: forecast,
            hour: localDate.getUTCHours()
        });
    });

    const today = new Date(
        (data.list[0].dt + data.city.timezone) * 1000
    );

    const todayKey = today.toISOString().split("T")[0];

    const nextThreeDays = Object.keys(dailyForecasts)
        .filter((date) => date > todayKey)
        .slice(0, 3);

    nextThreeDays.forEach((date) => {
        const forecasts = dailyForecasts[date];

        const selectedForecast = forecasts.reduce((closest, current) => {
            return Math.abs(current.hour - 12) < Math.abs(closest.hour - 12)
                ? current
                : closest;
        });

        const forecastDate = new Date(`${date}T12:00:00Z`);

        const dayName = forecastDate.toLocaleDateString("en-US", {
            weekday: "long",
            timeZone: "UTC"
        });

        const temperature = Math.round(
            selectedForecast.forecast.main.temp
        );

        const dayElement = document.createElement("p");

        dayElement.textContent = `${dayName}: ${temperature} °C`;

        weatherForecast.appendChild(dayElement);
    });
}

getWeather();


// Product Categories

const productsContainer = document.querySelector("#products-container");

if (productsContainer) {
    categories.forEach(category => {
        const categoryCard = document.createElement("div");

        categoryCard.classList.add("category-card");

        categoryCard.innerHTML = `
            <img src="${category.image}" alt="${category.name}" loading="lazy">
            <div class="category-information">
                <h2>${category.name}</h2>
                <p>${category.description}</p>
                <button class="learn-more-button" type="button">
                    Learn More
                </button>
            </div>
        `;

        productsContainer.appendChild(categoryCard);

        const learnMoreButton = categoryCard.querySelector(".learn-more-button");

        learnMoreButton.addEventListener("click", () => {
            showCategoryProducts(category.name);
        });
    });
}


// Product Dialog

const productDialog = document.querySelector("#product-dialog");
const dialogProductInformation = document.querySelector("#dialog-product-information");
const closeDialog = document.querySelector("#close-dialog");

async function showCategoryProducts(categoryName) {
    try {
        const response = await fetch("../data/products.json");

        if (!response.ok) {
            throw new Error("Unable to load the products.");
        }

        const products = await response.json();

        const selectedProducts = products.filter(product => {
            return product.category === categoryName;
        });

        dialogProductInformation.innerHTML = `
            <h2>${categoryName}</h2>

            ${selectedProducts.map(product => `
                <div class="product-item">
                    <img src="${product.image}" alt="${product.name}" loading="lazy">
                    <h3>${product.name}</h3>
                    <p>Category: ${product.category}</p>
                    <p>${product.description}</p>
                    <p>Price: ${product.price}</p>
                </div>
            `).join("")}
        `;

        productDialog.showModal();

    } catch (error) {
        dialogProductInformation.innerHTML = `
            <p>${error.message}</p>
        `;

        productDialog.showModal();
    }
}

if (closeDialog && productDialog) {
    closeDialog.addEventListener("click", () => {
        productDialog.close();
    });
}


// Form Submission Information

const submittedFirstName = document.querySelector("#submitted-first-name");
const submittedLastName = document.querySelector("#submitted-last-name");
const submittedEmail = document.querySelector("#submitted-email");
const submittedRequest = document.querySelector("#submitted-request");
const submittedMessage = document.querySelector("#submitted-message");
const submissionDate = document.querySelector("#submission-date");

if (submittedFirstName) {
    const formData = new URLSearchParams(window.location.search);

    submittedFirstName.textContent = formData.get("first-name") || "";
    submittedLastName.textContent = formData.get("last-name") || "";
    submittedEmail.textContent = formData.get("email") || "";

    const requests = formData.getAll("request");

    submittedRequest.textContent = requests.join(", ");

    submittedMessage.textContent = formData.get("message") || "";

    submissionDate.textContent = new Date().toLocaleString();
}