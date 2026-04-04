import axios from "axios";

const API_KEY = import.meta.env.VITE_WEATHER_API_KEY;

// Shahar nomi bo'yicha
export const getWeatherByCity = async (city) => {
  try {
    const res = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather`,
      {
        params: {
          q: city,
          appid: API_KEY,
          units: "metric",
          lang: "uz",
        },
      }
    );

    return formatWeather(res.data);
  } catch (error) {
    return { error: "Shahar topilmadi yoki API xatolik" };
  }
};

// Koordinatalar bo'yicha
export const getWeatherByCoords = async (lat, lon) => {
  try {
    const res = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather`,
      {
        params: {
          lat,
          lon,
          appid: API_KEY,
          units: "metric",
          lang: "uz",
        },
      }
    );

    return formatWeather(res.data);
  } catch (error) {
    return { error: "Joy topilmadi yoki API xatolik" };
  }
};

// Formatlash
const formatWeather = (data) => ({
  city: data.name,
  temp: data.main.temp,
  humidity: data.main.humidity,
  wind: data.wind.speed,
  desc: data.weather[0].description,
  icon: `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`,
});