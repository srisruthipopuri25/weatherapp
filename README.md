# Weather App (React + Open Meteo API)
A simple and modern weather application built with React.js and Axios, using the free Open-Meteo API for live weather and geocoding data.
Users can search for cities, view detailed weather forecasts, and see their recent searches stored in localStorage.

Live : https://weatherapp-meteor.vercel.app/

## This app is deployed at codesandbox and can be seen working live at:
https://codesandbox.io/p/sandbox/weather-app-jygp7y

# Features
Search for any city using the Open-Meteo Geocoding API
View real-time weather details (temperature, humidity, cloud cover)
Display hourly and daily forecasts
Save up to 5 recent searches using localStorage
Click recent searches to quickly reload weather data
Clean, modular React component structure

# How It Works
1. User searches a city → App calls
https://geocoding-api.open-meteo.com/v1/search?name={city}
to get matching cities (with coordinates).
2. User selects a city → App fetches weather data from
https://api.open-meteo.com/v1/forecast
using that city's latitude & longitude.
3. Weather is displayed with hourly and daily forecasts.
4. Recent Searches → Every selected city is saved in localStorage (max 5).
These persist between sessions and can be clicked again to reload weather data.

# Requirements
Before running this app, make sure you have:
Node.js (v16 or higher recommended)
npm or yarn package manager
An internet connection (for API access)

# Summary
This app demonstrates:
Clean React component design
Async API fetching with Axios
Error handling and loading states
Persistent data with localStorage
