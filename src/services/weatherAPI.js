
const cities = {
  Kathmandu: { latitude: 27.7172, longitude: 85.3240 },
  London: { latitude: 51.5072, longitude: -0.1276 },
  "New York": { latitude: 40.7128, longitude: -74.0060 },
  Tokyo: { latitude: 35.6762, longitude: 139.6503 },
  Sydney: { latitude: -33.8688, longitude: 151.2093 },
  Dubai: { latitude: 25.2048, longitude: 55.2708 }
};

export async function getWeather(city) {
  const location = cities[city];

  if (!location) {
    throw new Error("City not found.");
  }

  const params = new URLSearchParams({
    latitude: location.latitude,
    longitude: location.longitude,
    current:
      "temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m",
    timezone: "auto"
  });

  const response = await fetch(
    `https://api.open-meteo.com/v1/forecast?${params}`
  );

  if (!response.ok) {
    throw new Error("Unable to retrieve weather information.");
  }

  const data = await response.json();
  return data.current;
}

export function getWeatherDescription(code) {
  const descriptions = {
    0: "Clear Sky",
    1: "Mainly Clear",
    2: "Partly Cloudy",
    3: "Overcast",
    45: "Fog",
    48: "Depositing Rime Fog",
    51: "Light Drizzle",
    53: "Moderate Drizzle",
    55: "Dense Drizzle",
    61: "Slight Rain",
    63: "Moderate Rain",
    65: "Heavy Rain",
    71: "Slight Snow",
    73: "Moderate Snow",
    75: "Heavy Snow",
    80: "Rain Showers",
    81: "Moderate Rain Showers",
    82: "Heavy Rain Showers",
    95: "Thunderstorm",
    96: "Thunderstorm with Hail",
    99: "Thunderstorm with Hail"
  };

  return descriptions[code] || "Weather information unavailable";
}
