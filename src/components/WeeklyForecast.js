import React from 'react';

function WeeklyForecast({ forecast, unit }) {
  const tempUnit = unit === 'metric' ? '°C' : '°F';
  
  const dailyForecast = {};
  
  forecast.list.forEach(item => {
    const date = new Date(item.dt * 1000).toLocaleDateString('en-IN', { 
      weekday: 'short',
      day: 'numeric',
      month: 'short'
    });
    
    if (!dailyForecast[date]) {
      dailyForecast[date] = {
        temps: [],
        rain: 0,
        wind: [],
        icons: [],
        descriptions: []
      };
    }
    
    dailyForecast[date].temps.push(item.main.temp);
    dailyForecast[date].rain += item.pop || 0; 
    dailyForecast[date].wind.push(item.wind.speed);
    dailyForecast[date].icons.push(item.weather[0].icon);
    dailyForecast[date].descriptions.push(item.weather[0].description);
  });

  const weeklyData = Object.entries(dailyForecast).map(([date, data]) => {
    const avgTemp = data.temps.reduce((a, b) => a + b, 0) / data.temps.length;
    const maxTemp = Math.max(...data.temps);
    const minTemp = Math.min(...data.temps);
    const rainProb = (data.rain / data.temps.length) * 100; 
    const avgWind = data.wind.reduce((a, b) => a + b, 0) / data.wind.length;
    
    const iconCounts = {};
    data.icons.forEach(icon => {
      iconCounts[icon] = (iconCounts[icon] || 0) + 1;
    });
    const mainIcon = Object.keys(iconCounts).reduce((a, b) => 
      iconCounts[a] > iconCounts[b] ? a : b
    );

    return {
      date,
      avgTemp,
      maxTemp,
      minTemp,
      rainProb,
      avgWind,
      icon: mainIcon,
      description: data.descriptions[0]
    };
  });

  const sevenDayForecast = weeklyData.slice(0, 7);

  return (
    <div className="weekly-forecast">
      <h3>📅 7-Day Forecast</h3>
      <div className="forecast-grid">
        {sevenDayForecast.map((day, index) => (
          <div key={index} className="forecast-day-card">
            <div className="forecast-date">{day.date}</div>
            <img 
              src={`https://openweathermap.org/img/wn/${day.icon}@2x.png`}
              alt={day.description}
              className="forecast-icon"
            />
            <div className="forecast-temp">
              <span className="max-temp">{Math.round(day.maxTemp)}{tempUnit}</span>
              <span className="min-temp">{Math.round(day.minTemp)}{tempUnit}</span>
            </div>
            <div className="forecast-rain">
              <span>🌧️ {Math.round(day.rainProb)}%</span>
            </div>
            <div className="forecast-wind">
              <span>💨 {unit === 'metric' 
                ? (day.avgWind * 3.6).toFixed(1) 
                : (day.avgWind * 2.237).toFixed(1)} {unit === 'metric' ? 'km/h' : 'mph'}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default WeeklyForecast;