import React from 'react';

function Forecast({ forecast }) {
  const dailyForecast = forecast.list.filter((item) => 
    item.dt_txt.includes('12:00:00')
  );

  return (
    <div className="forecast">
      <h3>5-Day Forecast</h3>
      <div className="forecast-container">
        {dailyForecast.map((day, index) => (
          <div key={index} className="forecast-item">
            <div>{new Date(day.dt * 1000).toLocaleDateString('en-IN', { weekday: 'short' })}</div>
            <img 
              src={`http://openweathermap.org/img/wn/${day.weather[0].icon}.png`}
              alt={day.weather[0].description}
            />
            <div>{Math.round(day.main.temp)}°C</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Forecast;