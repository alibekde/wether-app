import { useState } from "react";
import { getWeatherByCity, getWeatherByCoords } from "./api";
import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/WeatherCard";
import "./App.css";

function App() {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  // Shahar qidirish
  const handleSearch = async (city) => {
    const data = await getWeatherByCity(city);
    if (data.error) {
      setError(data.error);
      setWeather(null);
    } else {
      setWeather(data);
      setError("");
    }
  };

  // Geolocation
  const handleGeo = () => {
    if (!navigator.geolocation) {
      setError("Geolokatsiya brauzeringiz tomonidan qo'llab-quvvatlanmaydi");
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        const data = await getWeatherByCoords(latitude, longitude);
        if (data.error) {
          setError(data.error);
          setWeather(null);
        } else {
          setWeather(data);
          setError("");
        }
      },
      (err) => {
        setError("Joylashuvni olishda xatolik: " + err.message);
      }
    );
  };

  return (
    <div className="app">
      <h1>🌤️ Weather App</h1>

      <SearchBox onSearch={handleSearch} onGeo={handleGeo} />

      {error && <p className="error">{error}</p>}

      {weather && <WeatherCard data={weather} />}
    </div>
  );
}

export default App;