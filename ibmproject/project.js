// Simple search filter for destinations
// --- SEARCH BAR FUNCTIONALITY --- //
const searchBar = document.getElementById('searchBar');
const destinations = document.querySelectorAll('.destination');

searchBar.addEventListener('input', () => {
  const query = searchBar.value.toLowerCase();
  destinations.forEach(dest => {
    const name = dest.querySelector('.card-title').textContent.toLowerCase();
    dest.style.display = name.includes(query) ? '' : 'none';
  });
});

// --- PLAN MODAL DYNAMIC CONTENT --- //
const planModal = document.getElementById('planModal');
planModal.addEventListener('show.bs.modal', event => {
  const button = event.relatedTarget;
  const destinationName = button.getAttribute('data-destination');
  document.getElementById('modalDestination').textContent = `Plan your trip to ${destinationName}`;
});

// --- WEATHER INTEGRATION --- //
const apiKey = "7e53b48e5f7e6e28a12e3d8c848836ef"; // Your API key
const destinationData = [
  { name: "Paris", lat: 48.8566, lon: 2.3522 },
  { name: "Goa", lat: 15.2993, lon: 74.1240 },
  { name: "Dubai", lat: 25.276987, lon: 55.296249 }
];

destinationData.forEach(dest => {
  fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${dest.lat}&lon=${dest.lon}&units=metric&appid=${apiKey}`)
    .then(res => res.json())
    .then(data => {
      // Find the card
      const card = Array.from(destinations).find(d => d.querySelector('.card-title').textContent === dest.name);
      const weatherElem = card.querySelector('.weather');

      // Update icon and text separately
      const icon = weatherElem.querySelector('.weather-icon');
      const text = weatherElem.querySelector('.weather-text');
      icon.src = `http://openweathermap.org/img/wn/${data.weather[0].icon}.png`;
      icon.alt = data.weather[0].description;
      text.textContent = `${Math.round(data.main.temp)}°C, ${data.weather[0].description}`;
    })
    .catch(err => console.error("Weather API error:", err));
});
