import axios from "axios";

const BASE_URL = "https://api.open-meteo.com/v1/forecast";

export async function getWeather({ latitude, longitude, timezone = "auto" }) {
  const params = {
    latitude,
    longitude,
    hourly: "temperature_2m,relative_humidity_2m,cloud_cover",
    daily: "temperature_2m_max,temperature_2m_min,weather_code",
    timezone,
  };

  const response = await axios.get(BASE_URL, { params });
  return response.data;
}
