const apiKey = "1e5c72574a92f498098bc234ae555aae";
const citySelect = document.getElementById("citySelect");
const weatherCards = document.getElementById("weatherCards");

async function getWeather(city) {
  const url = `https://api.openweathermap.org/data/2.5/forecast?q=${city}&appid=${apiKey}&units=metric&lang=es`;
  const response = await fetch(url);
  const data = await response.json();

  const today = data.list[0];
  const tomorrow = data.list[8];

  weatherCards.innerHTML = `
    <div class="card">
      <h3>${city} - Hoy</h3>
      <p>${today.weather[0].description}</p>
      <p>Temp: ${today.main.temp}°C</p>
    </div>
    <div class="card">
      <h3>${city} - Mañana</h3>
      <p>${tomorrow.weather[0].description}</p>
      <p>Temp: ${tomorrow.main.temp}°C</p>
    </div>
  `;
}

citySelect.addEventListener("change", () => {
  getWeather(citySelect.value);
});

getWeather(citySelect.value);
