import React, { useState } from "react";
import "./App.css";

function App() {
  // 🌆 State Variables
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  // 🔑 Your OpenWeatherMap API Key
  const apiKey = "2b8a4a3b450b37cc80edcce48a15fb4a";

  // 🌤 Fetch Weather Data
  const getWeather = async () => {
    if (!city) return;

    // Automatically append “,PH” for Philippine cities
    const formattedCity = `${city},PH`;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${formattedCity}&appid=${apiKey}&units=metric`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod === 200) {
        setWeather(data);
        setError("");
      } else {
        setError("⚠️ City not found. Try again.");
        setWeather(null);
      }
    } catch (err) {
      setError("❌ Failed to fetch weather data.");
      setWeather(null);
    }
  };

  // 🌈 Weather Icons (based on condition)
  const getWeatherIcon = (main) => {
    if (!main) return "🌍";
    switch (main.toLowerCase()) {
      case "clear":
        return "☀️";
      case "clouds":
        return "☁️";
      case "rain":
        return "🌧️";
      case "drizzle":
        return "🌦️";
      case "thunderstorm":
        return "⛈️";
      case "snow":
        return "❄️";
      case "mist":
      case "fog":
      case "haze":
        return "🌫️";
      default:
        return "🌍";
    }
  };

  return (
    <div className="app">
      {/* 🌦️ Header */}
      <h1 className="title">🌤 Weather Forecast</h1>

      {/* 🔍 Search Bar */}
      <div className="search-box">
        <input
          type="text"
          placeholder="🔎 Enter city name..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={getWeather}>Get Weather</button>
      </div>

      {/* ⚠️ Error Display */}
      {error && <p className="error">{error}</p>}

      {/* 🌈 Weather Display */}
      {weather && (
        <div className="weather-card">
          <h2>
            {weather.name}, {weather.sys.country}
          </h2>

          {/* 🌤 Dynamic Icon */}
          <div className="icon">
            {getWeatherIcon(weather.weather[0].main)}
          </div>

          {/* 📊 Weather Info */}
          <div className="weather-details">
            <p>🌡 Temperature: {weather.main.temp}°C</p>
            <p>🌤 Condition: {weather.weather[0].description}</p>
            <p>💧 Humidity: {weather.main.humidity}%</p>
            <p>💨 Wind Speed: {weather.wind.speed} m/s</p>
          </div>

          {/* 🗓 Date & Time */}
          <p className="date">
            🗓 {new Date().toLocaleDateString()} | 🕒{" "}
            {new Date().toLocaleTimeString()}
          </p>
        </div>
      )}
    </div>
  );
}

export default App;
