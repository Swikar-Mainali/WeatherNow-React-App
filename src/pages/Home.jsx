
import { useEffect, useState } from "react";
import {
  getWeather,
  getWeatherDescription
} from "../services/weatherAPI";

function Home() {
  const [city, setCity] = useState("Kathmandu");

  const [weather, setWeather] = useState(null);

  const [unit, setUnit] = useState(
    () => localStorage.getItem("weatherUnit") || "C"
  );

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function fetchWeather() {
      setLoading(true);
      setError("");

      try {
        const data = await getWeather(city);

        if (!ignore) {
          setWeather(data);
        }
      } catch (err) {
        if (!ignore) {
          setError(err.message);
          setWeather(null);
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchWeather();

    return () => {
      ignore = true;
    };
  }, [city]);

  useEffect(() => {
    localStorage.setItem("weatherUnit", unit);
  }, [unit]);

  const convertTemperature = (temperature) => {
    if (unit === "F") {
      return (temperature * 9) / 5 + 32;
    }

    return temperature;
  };

  return (
    <main className="home-container">
      <h1>Weather Forecast</h1>

      <p className="subtitle">
        Discover current weather conditions around the world.
      </p>

      <div className="city-selector">
        <label htmlFor="city">Choose Your City</label>

        <select
          id="city"
          value={city}
          onChange={(event) => setCity(event.target.value)}
        >
          <option value="Kathmandu">Kathmandu</option>
          <option value="London">London</option>
          <option value="New York">New York</option>
          <option value="Tokyo">Tokyo</option>
          <option value="Sydney">Sydney</option>
          <option value="Dubai">Dubai</option>
        </select>
      </div>

      <div className="unit-controls">
        <button
          className={unit === "C" ? "selected" : ""}
          onClick={() => setUnit("C")}
        >
          Celsius °C
        </button>

        <button
          className={unit === "F" ? "selected" : ""}
          onClick={() => setUnit("F")}
        >
          Fahrenheit °F
        </button>
      </div>

      {loading && (
        <p className="loading">Loading weather information...</p>
      )}

      {error && (
        <p className="error">{error}</p>
      )}

      {weather && !loading && (
        <section className="weather-card">
          <h2>📍 {city}</h2>

          <div className="temperature">
            {convertTemperature(weather.temperature_2m).toFixed(1)}
            °{unit}
          </div>

          <h3>
            {getWeatherDescription(weather.weather_code)}
          </h3>

          <div className="weather-details">
            <div className="detail-box">
              <span>💧</span>
              <h4>Humidity</h4>
              <p>{weather.relative_humidity_2m}%</p>
            </div>

            <div className="detail-box">
              <span>🌡️</span>
              <h4>Feels Like</h4>
              <p>
                {convertTemperature(
                  weather.apparent_temperature
                ).toFixed(1)}°{unit}
              </p>
            </div>

            <div className="detail-box">
              <span>💨</span>
              <h4>Wind Speed</h4>
              <p>{weather.wind_speed_10m} km/h</p>
            </div>
          </div>

          <p className="api-note">
            Live weather data powered by Open-Meteo.
          </p>
        </section>
      )}
    </main>
  );
}

export default Home;
