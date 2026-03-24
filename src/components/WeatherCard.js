import React from 'react';

function WeatherCard({ weather }) {
  const { name, main, weather: weatherInfo, wind } = weather;
  
  return (
    <div className="weather-card">
      <h2>{name}</h2>
      <div className="weather-main">
        <img 
          src={`http://openweathermap.org/img/wn/${weatherInfo[0].icon}@2x.png`}
          alt={weatherInfo[0].description}
        />
        <div className="temp">{Math.round(main.temp)}°C</div>
      </div>
      <div className="weather-desc">{weatherInfo[0].description}</div>
      <div className="weather-details">
        <div>Feels like: {Math.round(main.feels_like)}°C</div>
        <div>Humidity: {main.humidity}%</div>
        <div>Wind: {wind.speed} m/s</div>
        <div>Pressure: {main.pressure} hPa</div>
      </div>
    </div>
  );
}

export default WeatherCard;