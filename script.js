const apiKey = "1c25521b95daabe39a120ccc6e9e65fc"; // Replace with your API key
const cityCoordinates = {
  "Dharmavaram": [14.4141, 77.7196],
  "Anantapur": [14.6819, 77.6006],
  "Tirupati": [13.6288, 79.4192]
};

let map;

function loadWeather() {
  const city = document.getElementById('city').value;
  const [lat, lon] = cityCoordinates[city];
  const url = `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=metric&appid=${apiKey}`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      const temp = data.main.temp;
      const desc = data.weather[0].description;
      document.getElementById('loc').textContent = "Weather in " + city;
      document.getElementById('temp').textContent = `Temperature: ${temp}°C`;
      document.getElementById('desc').textContent = desc.charAt(0).toUpperCase() + desc.slice(1);
      document.getElementById('map-link').href = `https://www.google.com/maps/search/?api=1&query=${lat},${lon}`;
      updateMap(lat, lon, city);
    });
}

function updateMap(lat, lon, city) {
  if (map) {
    map.setView([lat, lon], 12);
    L.marker([lat, lon]).addTo(map).bindPopup(`${city}`).openPopup();
  } else {
    map = L.map('map').setView([lat, lon], 12);
    L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
      attribution: 'Tiles © Esri'
    }).addTo(map);
    L.marker([lat, lon]).addTo(map).bindPopup(`${city}`).openPopup();
  }
}
