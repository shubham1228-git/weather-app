import React from 'react';

function Loading() {
  return (
    <div className="loading">
      <div className="spinner"></div>
      <p>Loading weather data...</p>
    </div>
  );
}

export default Loading;