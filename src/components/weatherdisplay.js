// WeatherDisplay.js
import React from "react";

function WeatherDisplay({ selectedCity, weather }) {
  if (!selectedCity || !weather) return null;

  return (
    <div style={styles.card}>
      <h2>
        {selectedCity.name}, {selectedCity.country}
      </h2>
      <p>
        🌡 Max: {weather.daily.temperature_2m_max[0]}°C | Min:{" "}
        {weather.daily.temperature_2m_min[0]}°C
      </p>

      <h3>Next Hours</h3>
      <ul>
        {weather.hourly.time.map((time, idx) => {
          const localTime = new Date(time).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          });
          return (
            <li key={time}>
              <strong>{localTime}</strong> — 🌡{" "}
              {weather.hourly.temperature_2m[idx]}°C |{" "}
              {weather.hourly.relative_humidity_2m[idx]}% |{" "}
              {weather.hourly.cloud_cover[idx]}%
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const styles = {
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "16px",
    textAlign: "left",
    marginTop: "20px",
  },
  hourlyList: {
    listStyle: "none",
    padding: 0,
    marginTop: "10px",
  },
  hourlyItem: {
    padding: "4px 0",
    borderBottom: "1px solid #eee",
  },
};

export default WeatherDisplay;
