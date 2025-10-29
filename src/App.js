import React, { useState } from "react";
import { getCoordinates } from "./api/getcities";
import { getWeather } from "./api/weather";
import Weatherdisplay from "./components/weatherdisplay";
import Citiesdisplay from "./components/citiesdisplay";
import Searchbox from "./components/searchbox";
import RecentSearches from "./components/recentsearches";

function App() {
  const [city, setCity] = useState("");
  const [searchResults, setSearchResults] = useState([]);
  const [selectedCity, setSelectedCity] = useState(null);
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [recentSearches, setRecentSearches] = useState([]);
  // Step 1: Search city names using geocode API

  async function handleSearch(e) {
    e.preventDefault();
    setError("");
    setWeather(null);
    setSelectedCity(null);
    setSearchResults([]);
    setLoading(true);

    try {
      const results = await getCoordinates(city);
      setSearchResults(results);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  // Step 2: When user selects a city → fetch weather
  async function handleSelectCity(loc) {
    setSelectedCity(loc);
    setWeather(null);
    setError("");
    setLoading(true);

    try {
      const data = await getWeather(loc);
      setWeather(data);
      const cityData = {
        name: loc.name,
        country: loc.country,
        latitude: loc.latitude,
        longitude: loc.longitude,
      };

      const updated = [
        cityData,
        ...recentSearches.filter((c) => c.name !== loc.name),
      ];
      const limited = updated.slice(0, 5);
      setRecentSearches(limited);
      localStorage.setItem("recentCities", JSON.stringify(limited));
    } catch (err) {
      setError("Failed to load weather data");
    } finally {
      setLoading(false);
    }
  }

  // 🔹 Handle selecting a recent city
  async function onSelectRecent(cityObj) {
    await handleSelectCity(cityObj);
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.title}> Weather App</h1>
      <Searchbox
        city={city}
        setCity={setCity}
        handleSearch={handleSearch}
      ></Searchbox>
      <RecentSearches
        setRecentSearches={setRecentSearches}
        recentSearches={recentSearches}
        onSelectRecent={onSelectRecent}
      ></RecentSearches>

      {loading && (
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 200">
          <linearGradient id="a11">
            <stop offset="0" stop-color="#FF156D" stop-opacity="0"></stop>
            <stop offset="1" stop-color="#FF156D"></stop>
          </linearGradient>
          <circle
            fill="none"
            stroke="url(#a11)"
            stroke-width="15"
            stroke-linecap="round"
            stroke-dasharray="0 44 0 44 0 44 0 44 0 360"
            cx="100"
            cy="100"
            r="50"
            transform-origin="center"
          >
            <animateTransform
              type="rotate"
              attributeName="transform"
              calcMode="discrete"
              dur="2"
              values="360;324;288;252;216;180;144;108;72;36"
              repeatCount="indefinite"
            ></animateTransform>
          </circle>
        </svg>
      )}
      {error && <p style={{ color: "red" }}>{error}</p>}

      {/* Step 3: Show list of matching cities */}
      {searchResults.length > 0 && !selectedCity && (
        <Citiesdisplay
          searchResults={searchResults}
          handleSelectCity={handleSelectCity}
        ></Citiesdisplay>
      )}

      {/* Step 4: Show weather once a city is selected */}
      {selectedCity && weather && (
        <Weatherdisplay
          weather={weather}
          selectedCity={selectedCity}
        ></Weatherdisplay>
      )}
    </div>
  );
}

const styles = {
  container: {
    fontFamily: "Arial, sans-serif",
    padding: "20px",
    textAlign: "center",
    maxWidth: "600px",
    margin: "auto",
  },
  title: { marginBottom: "10px" },
  form: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "20px",
  },
  input: {
    padding: "8px",
    width: "70%",
    fontSize: "16px",
  },
  button: {
    padding: "8px 12px",
    marginLeft: "8px",
    cursor: "pointer",
  },
  listBox: {
    border: "1px solid #ddd",
    borderRadius: "8px",
    padding: "10px",
    background: "#f9f9f9",
  },
  list: { listStyle: "none", padding: 0, margin: 0 },
  listItem: {
    padding: "6px",
    cursor: "pointer",
    borderBottom: "1px solid #eee",
  },
  card: {
    border: "1px solid #ccc",
    borderRadius: "8px",
    padding: "16px",
    textAlign: "left",
    marginTop: "20px",
  },
};

export default App;
