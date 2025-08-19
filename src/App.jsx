import React, { useState } from "react";
import { weatherData } from "./data";
import SearchBar from "./components/SearchBar";
import CityList from "./components/CityList";
import WeatherCard from "./components/WeatherCard";

function App() {
  const [unit, setUnit] = useState("C");
  const [mainCity, setMainCity] = useState(weatherData[0]);
  const [error, setError] = useState("");

  const handleSearch = (cityName) => {
    const found = weatherData.find(
      (c) => c.city.toLowerCase() === cityName.toLowerCase()
    );
    if (found) {
      setMainCity(found);
      setError("");
    } else {
      setError("❌ City not found. Try another.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-blue-500 to-cyan-400 flex flex-col items-center p-6">
      <h1 className="text-4xl font-bold mb-6 text-white drop-shadow">🌦 Weather App</h1>

      {/* Search */}
      <SearchBar onSearch={handleSearch} />

      {/* Toggle */}
      <button
        onClick={() => setUnit(unit === "C" ? "F" : "C")}
        className="mb-8 bg-white/20 backdrop-blur-lg px-6 py-2 text-base rounded-full text-white shadow hover:bg-white/30 transition"
      >
        Toggle to °{unit === "C" ? "F" : "C"}
      </button>

      {/* Error Message */}
      {error && <p className="text-red-200 mb-4">{error}</p>}

      {/* Main City (centered big card) */}
      <div className="w-full max-w-md mb-10">
        <WeatherCard {...mainCity} unit={unit} />
      </div>

      {/* Other Cities */}
      <h2 className="text-2xl font-semibold mb-4 text-white">Other Cities</h2>
      <CityList
        data={weatherData.filter((c) => c.city !== mainCity.city)}
        unit={unit}
      />
    </div>
  );
}

export default App;
