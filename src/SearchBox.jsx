import React, { useState } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";

export default function SearchBox() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // ✅ Load environment variables
  const API_KEY = import.meta.env.VITE_API_KEY;
  const GEO_URL = import.meta.env.VITE_GEO_URL;
  const WEATHER_URL = import.meta.env.VITE_WEATHER_URL;

  const getWeatherInfo = async () => {
    if (!city) return;

    setLoading(true);
    setError("");
    setWeather(null);

    try {
      // 1️⃣ Get city coordinates (Geo API)
      const geoResponse = await fetch(
        `${GEO_URL}?q=${encodeURIComponent(city)}&limit=1&appid=${API_KEY}`
      );

      if (!geoResponse.ok) throw new Error("Geo API request failed");

      const geoData = await geoResponse.json();

      if (!geoData.length) {
        setError("City not found");
        setLoading(false);
        return;
      }

      const { lat, lon, name, country } = geoData[0];

      // 2️⃣ Get weather data (Weather API)
      const weatherResponse = await fetch(
        `${WEATHER_URL}?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`
      );

      if (!weatherResponse.ok) throw new Error("Weather API request failed");

      const data = await weatherResponse.json();

      // ✅ Print the full API response to console (formatted)
      console.log("🌦️ Full Weather API Response:");
      console.log(JSON.stringify(data, null, 2));

      // ✅ Combine Geo + Weather data
      const combinedData = {
        city: name,
        country,
        lat,
        lon,
        ...data,
      };

      setWeather(combinedData);
      setError("");
    } catch (err) {
      console.error("Error fetching weather:", err);
      setError("Something went wrong. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    getWeatherInfo();
  };

  return (
    <div style={{ textAlign: "center", marginTop: "2rem" }}>
      <h3>Search Weather</h3>
      <form onSubmit={handleSubmit}>
        <TextField
          value={city}
          onChange={(e) => setCity(e.target.value)}
          label="City"
          variant="outlined"
          style={{ marginRight: "10px" }}
        />
        <Button variant="contained" type="submit" disabled={loading}>
          {loading ? "Loading..." : "Search"}
        </Button>
      </form>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && weather.main && (
        <div
          style={{
            marginTop: "25px",
            borderRadius: "10px",
            padding: "15px",
            display: "inline-block",
            textAlign: "left",
          }}
        >
          <h4>
            {weather.city}, {weather.sys.country}
          </h4>
          <p>📍 Coordinates: {weather.lat}, {weather.lon}</p>
          <p>🌍 Country: {weather.country}</p>
          <p>🕒 Timezone: {weather.timezone}</p>
          <p>🌡️ Temperature: {weather.main.temp} °C</p>
          <p>🔼 Max Temp: {weather.main.temp_max} °C</p>
          <p>🔽 Min Temp: {weather.main.temp_min} °C</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>🌬️ Wind Speed: {weather.wind.speed} m/s</p>
          <p>🌥️ Condition: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}
