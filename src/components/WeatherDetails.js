import React from 'react';

function WeatherDetails({ weather, forecast, unit }) {
  const { main, wind, sys, visibility } = weather;
  const speedUnit = unit === 'metric' ? 'km/h' : 'mph';
  
  const sunrise = new Date(sys.sunrise * 1000).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit'
  });
  
  const sunset = new Date(sys.sunset * 1000).toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit'
  });

  const uvIndex = calculateUVIndex(weather);

  const airQuality = calculateAirQuality(main.humidity, main.pressure);

  return (
    <div className="weather-details">
      <h3>🔍 Detailed Analysis</h3>
      
      <div className="details-grid">
        <div className="detail-card">
          <span className="detail-icon">🌅</span>
          <span className="detail-label">Sunrise</span>
          <span className="detail-value">{sunrise}</span>
        </div>
        
        <div className="detail-card">
          <span className="detail-icon">🌇</span>
          <span className="detail-label">Sunset</span>
          <span className="detail-value">{sunset}</span>
        </div>
        
        <div className="detail-card">
          <span className="detail-icon">☀️</span>
          <span className="detail-label">UV Index</span>
          <span className="detail-value">{uvIndex.value}</span>
          <span className="detail-note">{uvIndex.level}</span>
        </div>
        
        <div className="detail-card">
          <span className="detail-icon">👁️</span>
          <span className="detail-label">Visibility</span>
          <span className="detail-value">{(visibility / 1000).toFixed(1)} km</span>
        </div>
        
        <div className="detail-card">
          <span className="detail-icon">💨</span>
          <span className="detail-label">Wind Gust</span>
          <span className="detail-value">
            {unit === 'metric' 
              ? (wind.gust ? (wind.gust * 3.6).toFixed(1) : 'N/A')
              : (wind.gust ? (wind.gust * 2.237).toFixed(1) : 'N/A')} {speedUnit}
          </span>
        </div>
        
        <div className="detail-card">
          <span className="detail-icon">🌍</span>
          <span className="detail-label">Air Quality</span>
          <span className="detail-value">{airQuality.value}</span>
          <span className="detail-note">{airQuality.level}</span>
        </div>
      </div>
    </div>
  );
}

function calculateUVIndex(weather) {
  const clouds = weather.clouds?.all || 0;
  const isDay = weather.dt > weather.sys.sunrise && weather.dt < weather.sys.sunset;
  
  if (!isDay) return { value: '0', level: 'Low' };
  
  if (clouds > 70) return { value: '0-2', level: 'Low' };
  if (clouds > 30) return { value: '3-5', level: 'Moderate' };
  return { value: '6-7', level: 'High' };
}

function calculateAirQuality(humidity, pressure) {
  if (humidity > 80 && pressure < 1000) return { value: 'Poor', level: 'Unhealthy' };
  if (humidity > 60 || pressure < 1010) return { value: 'Moderate', level: 'Moderate' };
  return { value: 'Good', level: 'Good' };
}

export default WeatherDetails;