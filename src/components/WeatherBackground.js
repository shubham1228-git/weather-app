import React from 'react';

function WeatherBackground({ condition }) {
  const renderRainDrops = () => {
    return (
      <div className="rain-drops">
        {[...Array(50)].map((_, i) => (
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
  };

  const renderClouds = () => {
    return (
      <>
        <div className="cloud cloud1"></div>
        <div className="cloud cloud2"></div>
        <div className="cloud cloud3"></div>
      </>
    );
  };

  const renderSnowflakes = () => {
    return (
      <div className="snowflakes">
        {[...Array(30)].map((_, i) => (
          <div
            key={i}
            className="snowflake"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 4}s`,
              fontSize: `${10 + Math.random() * 15}px`
            }}
          >
            ❄️
          </div>
        ))}
      </div>
    );
  };

  const renderSun = () => {
    return <div className="sun"></div>;
  };

  const renderStars = () => {
    return (
      <>
        {[...Array(50)].map((_, i) => (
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
      </>
    );
  };

  switch (condition) {
    case 'rain':
      return renderRainDrops();
    case 'cloudy':
      return renderClouds();
    case 'snow':
      return renderSnowflakes();
    case 'thunderstorm':
      return (
        <>
          {renderRainDrops()}
          {renderClouds()}
        </>
      );
    case 'sunset':
      return renderSun();
    case 'clear-night':
      return renderStars();
    default:
      return null;
  }
}

export default WeatherBackground;