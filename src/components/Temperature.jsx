import React, { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import "../components/styles.css";

const Temperature = () => {
  const [temp, setTemp] = useState(null);
  const [city, setCity] = useState("");

  const getWeather = () => {
    if (!city) {
      alert("Please enter a city");
      return;
    }

    // Step 1: City → Latitude & Longitude
    axios
      .get("https://geocoding-api.open-meteo.com/v1/search", {
        params: { name: city, count: 1 },
      })
      .then((res) => {
        if (!res.data.results) {
          alert("City not found");
          return;
        }

        const { latitude, longitude } = res.data.results[0];

        // Step 2: Fetch Weather
        return axios.get("https://api.open-meteo.com/v1/forecast", {
          params: {
            latitude,
            longitude,
            current_weather: true,
          },
        });
      })
      .then((res) => {
        if (res) {
          setTemp(res.data.current_weather.temperature);
        }
      })
      .catch((err) => console.error(err));
  };

  return (
    <div>
      <div className="head">
        <Link to="/">Main Page</Link>
        <Link to="/temperature">Weather Page</Link>
        <h3>Welcome to API access via Axios - Users Page!</h3>
      </div>

      <input
        placeholder="Enter city"
        style={{
          width: 400,
          height: 30,
          padding: 5,
          color: "blue",
          backgroundColor: "lightblue",
          fontSize: 18,
        }}
        value={city}
        onChange={(e) => setCity(e.target.value)}
      />

      <br /><br />

      
      <button onClick={getWeather}>Get Weather</button>

      {temp !== null && <h1>Temperature is {temp} °C</h1>}
    </div>
  );
};

export default Temperature;
