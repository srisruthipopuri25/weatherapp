import axios from "axios";

const GEO_URL = "https://geocoding-api.open-meteo.com/v1/search";

export async function getCoordinates(city) {
  const response = await axios.get(GEO_URL, { params: { name: city } });
  const results = response.data.results;
  if (!results || results.length === 0) throw new Error("City not found");
  return results; // return the full list of matching cities
}
