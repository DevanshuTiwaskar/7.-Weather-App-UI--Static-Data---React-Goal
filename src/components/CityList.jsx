import React from "react";
import WeatherCard from "./WeatherCard";

const CityList = ({ data, unit }) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 w-full max-w-6xl mt-4">
      {data.map((city, index) => (
        <WeatherCard key={index} {...city} unit={unit} />
      ))}
    </div>
  );
};

export default CityList;
