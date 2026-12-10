const API_KEY = "40d77a43628a34a6470e602bee34446c";
const form = document.getElementById("weather-form");
const input = document.getElementById("city-input");
const result = document.getElementById("weather-result");

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const city = input.value.trim();
  if (!city) return;

  result.innerHTML = `<p class="hint">Loading...</p>`;
  try {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=imperial&appid=${API_KEY}`;
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("City not found or invalid API key.");
    }
    const data = await response.json();
    result.innerHTML = `
      <h2>${data.name}, ${data.sys.country}</h2>
      <div class="temp">${Math.round(data.main.temp)}°F</div>
      <p class="desc">${data.weather[0].description}</p>
      <p class="meta">Humidity: ${data.main.humidity}% • Wind: ${Math.round(data.wind.speed)} mph</p>
    `;
  } catch (error) {
    result.innerHTML = `<p class="hint">${error.message}</p>`;
  }
});
