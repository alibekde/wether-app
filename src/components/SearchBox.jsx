import { useState } from "react";

const SearchBox = ({ onSearch, onGeo }) => {
  const [city, setCity] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (city.trim() !== "") onSearch(city);
  };

  return (
    <div className="search-box">
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Shaharni kiriting..."
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button type="submit">🔍 Qidirish</button>
        <button type="button" onClick={onGeo}>📍 Hozirgi joy</button>
      </form>
    </div>
  );
};

export default SearchBox;