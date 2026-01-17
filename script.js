const apiKey = 'YOUR_OPENWEATHERMAP_API_KEY';
const getWeatherBtn = document.getElementById('get-weather-btn');
const locationInput = document.getElementById('location-input');
const locationElement = document.getElementById('location');
const weatherDescriptionElement = document.getElementById('weather-description');
const temperatureElement = document.getElementById('temperature');
const humidityElement = document.getElementById('humidity');

getWeatherBtn.addEventListener('click', getWeather);

function getWeather() {
    const location = locationInput.value;
    const url = `https:                                                                                      

    fetch(url)
        .then(response => response.json())
        .then(data => {
            locationElement.textContent = data.name;
            weatherDescriptionElement.textContent = data.weather[0].description;
            temperatureElement.textContent = //api.openweathermap.org/data/2.5/weather?q=${location}&appid=${apiKey}&units=metric;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            locationElement.textContent = data.name;
            weatherDescriptionElement.textContent = data.weather[0].description;
            temperatureElement.textContent = ${data.main.temp}°C;
            humidityElement.textContent = Humidity: ${data.main.humidity}%;
        })
        .catch(error => console.error(error));
}

                               
navigator.geolocation.getCurrentPosition(position => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    const url = `// Get current location weather
navigator.geolocation.getCurrentPosition(position => {
    const lat = position.coords.latitude;
    const lon = position.coords.longitude;
    const url = https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric;

    fetch(url)
        .then(response => response.json())
        .then(data => {
            locationElement.textContent = data.name;
            weatherDescriptionElement.textContent = data.weather[0].description;
            temperatureElement.textContent = ${data.main.temp}°C;
            humidityElement.textContent = Humidity: ${data.main.humidity}%;
        })
        .catch(error => console.error(error));
});

const status = document.querySelector('#status');
const latText = document.querySelector('#lat');
const longText = document.querySelector('#long');
const accText = document.querySelector('#acc');
const btn = document.querySelector('#find-me');

btn.addEventListener('click', () => {
    if (!navigator.geolocation) {
        status.textContent = 'Geolocation is not supported by your browser';
    } else {
        status.textContent = 'Locating…';
        
        // Requesting high accuracy forces GPS usage if hardware is available
        const options = {
            enableHighAccuracy: true, 
            timeout: 5000,
            maximumAge: 0
        };

        navigator.geolocation.getCurrentPosition(success, error, options);
    }
});

function success(position) {
    const latitude  = position.coords.latitude;
    const longitude = position.coords.longitude;
    const accuracy  = position.coords.accuracy;

    status.textContent = 'Location Found!';
    latText.textContent = latitude.toFixed(6);
    longText.textContent = longitude.toFixed(6);
    accText.textContent = Math.round(accuracy);

    // Create a link to Google Maps
    const mapContainer = document.querySelector('#map-link-container');
    mapContainer.innerHTML = `<br><a href="https://www.google.com/maps?q=${latitude},${longitude}" target="_blank">View on Google Maps</a>`;
}

function error() {
    status.textContent = 'Unable to retrieve your location. Make sure GPS/Location is ON.';
}

window.onload = () => {
    const status = document.getElementById('status');
    const info = document.getElementById('info');
    const loader = document.getElementById('loader');

    if (!navigator.geolocation) {
        status.textContent = "Geolocation not supported";
        loader.style.display = "none";
    } else {
        // High Accuracy settings for GPS
        const options = {
            enableHighAccuracy: true,
            timeout: 10000,
            maximumAge: 0
        };

        navigator.geolocation.getCurrentPosition(success, error, options);
    }
};

function success(position) {
    document.getElementById('status').textContent = "Location Secured";
    document.getElementById('loader').style.animation = "none";
    document.getElementById('loader').style.background = "#4ade80"; // Green for success
    
    document.getElementById('info').classList.remove('hidden');
    document.getElementById('lat').textContent = position.coords.latitude.toFixed(4);
    document.getElementById('long').textContent = position.coords.longitude.toFixed(4);
    document.getElementById('accuracy').textContent = Math.round(position.coords.accuracy);
}

function error(err) {
    document.getElementById('status').textContent = "Permission Denied";
    document.getElementById('loader').style.background = "#f87171"; // Red for error
    console.warn(`ERROR(${err.code}): ${err.message}`);
}

const API_KEY = "YOUR_API_KEY";

async function getAccurateForecast(lat, lon) {
    const url = `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        // Update Current Weather
        document.getElementById('city').innerText = data.city.name;
        document.getElementById('curr-temp').innerText = Math.round(data.list[0].main.temp) + "°C";
        document.getElementById('curr-desc').innerText = data.list[0].weather[0].description;
        document.getElementById('curr-icon').src = `https://openweathermap.org/img/wn/${data.list[0].weather[0].icon}@2x.png`;

        // Update 5-Day Forecast (filtering for 12:00 PM each day)
        const forecastDiv = document.getElementById('forecast');
        forecastDiv.innerHTML = ""; // Clear loader

        data.list.forEach((item, index) => {
            // The API returns data every 3 hours. index % 8 filters to roughly once per day.
            if (index % 8 === 0) {
                const date = new Date(item.dt * 1000).toLocaleDateString('en', {weekday: 'short'});
                forecastDiv.innerHTML += `
                    <div class="forecast-card">
                        <div class="date">${date}</div>
                        <img src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png">
                        <div class="temp">${Math.round(item.main.temp)}°C</div>
                    </div>
                `;
            }
        });
    } catch (error) {
        console.error("Error fetching forecast:", error);
    }
}

// Automatically trigger on load
navigator.geolocation.getCurrentPosition(pos => {
    getAccurateForecast(pos.coords.latitude, pos.coords.longitude);
});