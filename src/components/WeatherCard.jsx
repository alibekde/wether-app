const WeatherCard = ({ data }) => {
    return (
      <div className="weather-card">
        <h2>{data.city}</h2>
        <img src={data.icon} alt={data.desc} />
        <p>{data.desc}</p>
        <p>🌡️ Harorat: {data.temp}°C</p>
        <p>💨 Shamol: {data.wind} m/s</p>
        <p>💧 Namlik: {data.humidity}%</p>
      </div>
    );
  };
  
  export default WeatherCard;