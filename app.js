const locationElement = document.querySelector('.weather-location');
const temperatureElement = document.querySelector('.weather-temperature');
const conditionElement = document.querySelector('.weather-condition');
const cityInput = document.getElementById('city-input-field');
const searchButton = document.getElementById('search-weather-btn');

function renderWeatherToDOM(weatherRecord) {
  if (!locationElement || !temperatureElement || !conditionElement) {
    return;
  }

  locationElement.textContent = weatherRecord.location;
  temperatureElement.textContent = weatherRecord.temperature;
  conditionElement.textContent = weatherRecord.condition;
}

async function fetchWeatherData(targetCity) {
  conditionElement.textContent = 'Querying satellite data network...';

  try {
    const response = await fetch('https://jsonplaceholder.typicode.com/posts/1');
    if (!response.ok) {
      throw new Error(`Network response was not ok (${response.status})`);
    }

    const data = await response.json();

    const weatherRecord = {
      location: `${targetCity} — ${data.title ? data.title.slice(0, 32) : 'Local Station'}`,
      temperature: `${Math.round((data.id || 1) * 3.7 + 12)}°C`,
      condition: data.body
        ? `Mock conditions based on payload: ${data.body.slice(0, 48)}...`
        : 'Clear skies with mild humidity.',
    };

    renderWeatherToDOM(weatherRecord);
  } catch (error) {
    renderWeatherToDOM({
      location: targetCity,
      temperature: 'N/A',
      condition: 'Unable to retrieve weather details. Please try again.',
    });
    console.error('Weather fetch failed:', error);
  }
}

function handleSearchClick() {
  const cityName = cityInput.value.trim();
  if (!cityName) {
    cityInput.focus();
    conditionElement.textContent = 'Please enter a city name to continue.';
    return;
  }

  fetchWeatherData(cityName);
}

if (searchButton) {
  searchButton.addEventListener('click', handleSearchClick);
}
