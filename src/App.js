

  import React, { useState, useEffect, useCallback } from 'react';
import SearchBar from './components/SearchBar';
import CurrentWeather from './components/CurrentWeather';
import WeeklyForecast from './components/WeeklyForecast';
import WeatherChart from './components/WeatherChart';
import WeatherDetails from './components/WeatherDetails';
import './App.css';

function App() {
  const [weatherData, setWeatherData] = useState(null);
  const [forecastData, setForecastData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [unit, setUnit] = useState('metric');
  const [locationDetected, setLocationDetected] = useState(false);

const API_KEY = 'a3bc3954cb9bb2dd0c33ecd013725a37';

  const getWeatherByCoords = useCallback(async (lat, lon) => {
    try {
      setLoading(true);
      setError('');

      const weatherResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`
      );

      const forecastResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=${unit}&appid=${API_KEY}`
      );

      if (!weatherResponse.ok || !forecastResponse.ok) {
        throw new Error('Unable to fetch weather data');
      }

      const weather = await weatherResponse.json();
      const forecast = await forecastResponse.json();

      setWeatherData(weather);
      setForecastData(forecast);
      setLocationDetected(true);
      setError('');
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
      setForecastData(null);
    } finally {
      setLoading(false);
    }
  }, [unit, API_KEY]);

  const getWeatherData = useCallback(async (city) => {
    try {
      setLoading(true);
      setError('');

      const weatherResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=${unit}&appid=${API_KEY}`
      );

      const forecastResponse = await fetch(
        `https://api.openweathermap.org/data/2.5/forecast?q=${city}&units=${unit}&appid=${API_KEY}`
      );

      if (!weatherResponse.ok || !forecastResponse.ok) {
        throw new Error('City not found. Please check the city name.');
      }

      const weather = await weatherResponse.json();
      const forecast = await forecastResponse.json();

      setWeatherData(weather);
      setForecastData(forecast);
      setError('');
    } catch (err) {
      setError(err.message);
      setWeatherData(null);
      setForecastData(null);
    } finally {
      setLoading(false);
    }
  }, [unit, API_KEY]);

  const getCurrentLocation = useCallback(() => {
    if (navigator.geolocation) {
      setLoading(true);
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          getWeatherByCoords(latitude, longitude);
        },
        (error) => {
          console.log("Location error:", error);
          let errorMessage = "Unable to get your location. ";
          
          if (error.code === 1) {
            errorMessage += "Location permission denied. Please allow location access or search manually.";
          } else if (error.code === 2) {
            errorMessage += "Location unavailable. Please check your GPS or search manually.";
          } else if (error.code === 3) {
            errorMessage += "Location request timed out. Please try again or search manually.";
          } else {
            errorMessage += "Please search manually.";
          }
          
          setError(errorMessage);
          setLoading(false);
          getWeatherData('Patna');
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    } else {
      setError("Geolocation not supported by your browser. Please search manually.");
      getWeatherData('Patna');
    }
  }, [getWeatherByCoords, getWeatherData]);

  useEffect(() => {
    getCurrentLocation();
  }, [getCurrentLocation]);

  const toggleUnit = () => {
    setUnit(unit === 'metric' ? 'imperial' : 'metric');
    if (weatherData) {
      if (locationDetected && weatherData.coord) {
        getWeatherByCoords(weatherData.coord.lat, weatherData.coord.lon);
      } else if (weatherData.name) {
        getWeatherData(weatherData.name);
      }
    }
  };

  return (
    <div className="app">
      <header className="app-header">
        <h1>🌤️ WeatherWise Pro</h1>
        <div className="header-controls">
          {locationDetected && (
            <span className="location-badge">📍 Auto-detected</span>
          )}
          <button onClick={toggleUnit} className="unit-toggle">
            {unit === 'metric' ? '°C' : '°F'}
          </button>
        </div>
      </header>

      <SearchBar onSearch={getWeatherData} />

      {loading && (
        <div className="loading-container">
          <div className="spinner"></div>
          <p>Detecting your location and fetching weather...</p>
        </div>
      )}

      {error && (
        <div className="error-message">
          <span>❌</span>
          <p>{error}</p>
        </div>
      )}

      {weatherData && forecastData && (
        <div className="weather-dashboard">
          <CurrentWeather weather={weatherData} unit={unit} />
          <WeatherDetails weather={weatherData} forecast={forecastData} unit={unit} />
          <WeeklyForecast forecast={forecastData} unit={unit} />
          <WeatherChart forecast={forecastData} unit={unit} />
        </div>
      )}
    </div>
  );
}

export default App;