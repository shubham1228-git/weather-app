import React, { useEffect, useState } from 'react';

function CurrentWeather({ weather, unit }) {
  const [weatherEffect, setWeatherEffect] = useState('clear-day');
  
  const { name, sys, main, weather: weatherInfo, wind, clouds, dt } = weather;
  const tempUnit = unit === 'metric' ? '°C' : '°F';
  const speedUnit = unit === 'metric' ? 'km/h' : 'mph';

  const windSpeed = unit === 'metric' 
    ? (wind.speed * 3.6).toFixed(1)
    : (wind.speed * 2.237).toFixed(1);

  useEffect(() => {
    if (!weather) return;
    
    const condition = weatherInfo[0].main.toLowerCase();
    const description = weatherInfo[0].description.toLowerCase();
    const isDay = dt > sys.sunrise && dt < sys.sunset;
    
    if (condition.includes('rain') || description.includes('rain')) {
      setWeatherEffect('rain');
    } else if (condition.includes('cloud') || description.includes('cloud')) {
      setWeatherEffect('cloudy');
    } else if (condition.includes('snow') || description.includes('snow')) {
      setWeatherEffect('snow');
    } else if (condition.includes('thunder') || description.includes('thunder')) {
      setWeatherEffect('thunderstorm');
    } else if (!isDay && condition.includes('clear')) {
      setWeatherEffect('clear-night');
    } else if (sys.sunset - dt < 3600 || dt - sys.sunrise < 3600) {
      setWeatherEffect('sunset');
    } else {
      setWeatherEffect('clear-day');
    }
  }, [weather, weatherInfo, dt, sys.sunrise, sys.sunset]);

  // Rain drops component
  const RainEffect = () => (
    <div className="weather-effect rain-effect">
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className="rain-drop"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`,
            animationDuration: `${0.5 + Math.random() * 0.5}s`
          }}
        />
      ))}
    </div>
  );

  // Clouds component
  const CloudEffect = () => (
    <div className="weather-effect cloud-effect">
      <div className="effect-cloud cloud1"></div>
      <div className="effect-cloud cloud2"></div>
      <div className="effect-cloud cloud3"></div>
    </div>
  );

  // Snow effect
  const SnowEffect = () => (
    <div className="weather-effect snow-effect">
      {[...Array(20)].map((_, i) => (
        <div
          key={i}
          className="snow-flake"
          style={{
            left: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 3}s`,
            animationDuration: `${3 + Math.random() * 4}s`
          }}
        >
          ❄️
        </div>
      ))}
    </div>
  );

  const SunEffect = () => (
    <div className="weather-effect sun-effect">
      <div className="effect-sun"></div>
    </div>
  );

  const StarsEffect = () => (
    <div className="weather-effect stars-effect">
      {[...Array(30)].map((_, i) => (
        <div
          key={i}
          className="star"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`
          }}
        />
      ))}
    </div>
  );

  const renderEffect = () => {
    switch (weatherEffect) {
      case 'rain':
        return <RainEffect />;
      case 'cloudy':
        return <CloudEffect />;
      case 'snow':
        return <SnowEffect />;
      case 'thunderstorm':
        return (
          <>
            <RainEffect />
            <CloudEffect />
            <div className="lightning-flash"></div>
          </>
        );
      case 'sunset':
        return <SunEffect />;
      case 'clear-night':
        return <StarsEffect />;
      default:
        return null; 
    }
  };

  const getBackgroundClass = () => {
    switch (weatherEffect) {
      case 'rain':
        return 'weather-bg-rain';
      case 'cloudy':
        return 'weather-bg-cloudy';
      case 'snow':
        return 'weather-bg-snow';
      case 'thunderstorm':
        return 'weather-bg-thunderstorm';
      case 'sunset':
        return 'weather-bg-sunset';
      case 'clear-night':
        return 'weather-bg-clear-night';
      default:
        return 'weather-bg-clear-day';
    }
  };

  return (
    <div className={`current-weather ${getBackgroundClass()}`}>
      {renderEffect()}
      
      <div className="weather-content" style={{ position: 'relative', zIndex: 2 }}>
        <div className="weather-header">
          <div>
            <h2>{name}, {sys.country}</h2>
            <p className="date">{new Date(dt * 1000).toLocaleDateString('en-IN', { 
              weekday: 'long', 
              year: 'numeric', 
              month: 'long', 
              day: 'numeric' 
            })}</p>
          </div>
          <div className="weather-icon-large">
            <img 
              src={`https://openweathermap.org/img/wn/${weatherInfo[0].icon}@4x.png`}
              alt={weatherInfo[0].description}
            />
          </div>
        </div>

        <div className="temperature-container">
          <div className="main-temp">
            <span className="temp-value">{Math.round(main.temp)}</span>
            <span className="temp-unit">{tempUnit}</span>
          </div>
          <div className="feels-like">
            Feels like {Math.round(main.feels_like)}{tempUnit}
          </div>
          <div className="weather-description">
            {weatherInfo[0].description}
          </div>
        </div>

        <div className="weather-stats">
          <div className="stat-card">
            <span className="stat-label">🌡️ Min Temp</span>
            <span className="stat-value">{Math.round(main.temp_min)}{tempUnit}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">🔥 Max Temp</span>
            <span className="stat-value">{Math.round(main.temp_max)}{tempUnit}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">💧 Humidity</span>
            <span className="stat-value">{main.humidity}%</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">💨 Wind</span>
            <span className="stat-value">{windSpeed} {speedUnit}</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">☁️ Clouds</span>
            <span className="stat-value">{clouds.all}%</span>
          </div>
          <div className="stat-card">
            <span className="stat-label">📊 Pressure</span>
            <span className="stat-value">{main.pressure} hPa</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CurrentWeather;