import React from "react";

const WeatherCard = ({ city, temperature, condition, humidity, wind, icon, unit }) => {
  const temp = unit === "C" ? temperature : (temperature * 9) / 5 + 32;

  return (
    <div className="backdrop-blur-lg bg-white/20 shadow-lg border border-white/30 rounded-2xl p-6 text-center transition transform hover:scale-105 hover:shadow-xl">
      <h2 className="text-xl font-bold text-white">{city}</h2>
      <div className="text-5xl my-2">{icon}</div>
      <p className="text-3xl font-semibold text-white">
        {Math.round(temp)}°{unit}
      </p>
      <p className="text-gray-200">{condition}</p>
      <div className="flex justify-between text-sm text-gray-100 mt-3">
        <span>💧 {humidity}%</span>
        <span>🌬 {wind} km/h</span>
      </div>
    </div>
  );
};

export default WeatherCard;
