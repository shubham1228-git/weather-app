import React from 'react';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ComposedChart
} from 'recharts';

function WeatherChart({ forecast, unit }) {
  const tempUnit = unit === 'metric' ? '°C' : '°F';
  const speedUnit = unit === 'metric' ? 'km/h' : 'mph';
  
  
  const chartData = forecast.list.slice(0, 8).map(item => ({
    time: new Date(item.dt * 1000).toLocaleTimeString('en-IN', { 
      hour: '2-digit', 
      minute: '2-digit' 
    }),
    temperature: Math.round(item.main.temp),
    feelsLike: Math.round(item.main.feels_like),
    minTemp: Math.round(item.main.temp_min),
    maxTemp: Math.round(item.main.temp_max),
    humidity: item.main.humidity,
    rainProb: Math.round((item.pop || 0) * 100),
    windSpeed: unit === 'metric' 
      ? (item.wind.speed * 3.6).toFixed(1) 
      : (item.wind.speed * 2.237).toFixed(1),
    pressure: item.main.pressure
  }));

  // Weekly data for area chart
  const weeklyData = [];
  for (let i = 0; i < forecast.list.length; i += 8) {
    if (forecast.list[i]) {
      const date = new Date(forecast.list[i].dt * 1000).toLocaleDateString('en-IN', {
        weekday: 'short',
        day: 'numeric'
      });
      weeklyData.push({
        date,
        temp: Math.round(forecast.list[i].main.temp),
        humidity: forecast.list[i].main.humidity
      });
    }
  }

  return (
    <div className="weather-charts">
      <h3>📊 Weather Analysis</h3>
      
      <div className="chart-container">
        <h4>🌡️ Temperature Comparison (LineChart)</h4>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="temperature" 
              stroke="#8884d8" 
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 8 }}
              name={`Temperature (${tempUnit})`}
            />
            <Line 
              type="monotone" 
              dataKey="feelsLike" 
              stroke="#ff7300" 
              strokeWidth={2}
              dot={{ r: 4 }}
              name={`Feels Like (${tempUnit})`}
            />
            <Line 
              type="monotone" 
              dataKey="minTemp" 
              stroke="#82ca9d" 
              strokeWidth={2}
              dot={{ r: 4 }}
              name={`Min Temp (${tempUnit})`}
            />
            <Line 
              type="monotone" 
              dataKey="maxTemp" 
              stroke="#ff0000" 
              strokeWidth={2}
              dot={{ r: 4 }}
              name={`Max Temp (${tempUnit})`}
            />
          </LineChart>
        </ResponsiveContainer>
        <p className="chart-note">📌 LineChart shows temperature trends over time</p>
      </div>

      <div className="chart-container">
        <h4>🌡️ Temperature Range (AreaChart)</h4>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area 
              type="monotone" 
              dataKey="maxTemp" 
              stroke="#ff0000" 
              fill="#ffcccc" 
              name={`Max Temp (${tempUnit})`}
            />
            <Area 
              type="monotone" 
              dataKey="minTemp" 
              stroke="#0000ff" 
              fill="#ccccff" 
              name={`Min Temp (${tempUnit})`}
            />
            <Area 
              type="monotone" 
              dataKey="temperature" 
              stroke="#8884d8" 
              fill="#8884d8" 
              fillOpacity={0.5}
              name={`Avg Temp (${tempUnit})`}
            />
          </AreaChart>
        </ResponsiveContainer>
        <p className="chart-note">📌 AreaChart shows temperature range with filled areas</p>
      </div>

      <div className="chart-container">
        <h4>📅 Weekly Temperature Overview (AreaChart)</h4>
        <ResponsiveContainer width="100%" height={300}>
          <AreaChart data={weeklyData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Area 
              type="monotone" 
              dataKey="temp" 
              stroke="#8884d8" 
              fill="#8884d8" 
              fillOpacity={0.6}
              name={`Temperature (${tempUnit})`}
            />
            <Area 
              type="monotone" 
              dataKey="humidity" 
              stroke="#82ca9d" 
              fill="#82ca9d" 
              fillOpacity={0.6}
              name="Humidity (%)"
            />
          </AreaChart>
        </ResponsiveContainer>
        <p className="chart-note">📌 Weekly temperature and humidity trend</p>
      </div>

      <div className="chart-container">
        <h4>☔ Rain Probability (LineChart)</h4>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Legend />
            <Line 
              type="monotone" 
              dataKey="rainProb" 
              stroke="#2196f3" 
              strokeWidth={3}
              dot={{ r: 6 }}
              name="Rain Probability (%)"
            />
          </LineChart>
        </ResponsiveContainer>
        <p className="chart-note">📌 Rain probability trend - when will it rain?</p>
      </div>

      <div className="chart-container">
        <h4>💨 Wind Speed & Pressure (Composed)</h4>
        <ResponsiveContainer width="100%" height={300}>
          <ComposedChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis yAxisId="left" />
            <YAxis yAxisId="right" orientation="right" />
            <Tooltip />
            <Legend />
            <Bar 
              yAxisId="left"
              dataKey="windSpeed" 
              fill="#ffc658" 
              name={`Wind Speed (${speedUnit})`}
            />
            <Line 
              yAxisId="right"
              type="monotone" 
              dataKey="pressure" 
              stroke="#ff7300" 
              name="Pressure (hPa)"
            />
          </ComposedChart>
        </ResponsiveContainer>
        <p className="chart-note">📌 Wind speed (bars) vs Pressure (line)</p>
      </div>
    </div>
  );
}

export default WeatherChart;