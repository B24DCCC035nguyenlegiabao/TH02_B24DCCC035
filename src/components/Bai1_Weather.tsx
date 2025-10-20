import React, { useState } from "react";
import axios from "axios";

interface WeatherData {
  current_condition: [
    {
      temp_C: string;
      weatherDesc: [{ value: string }];
    }
  ];
}

const Bai1_Weather: React.FC = () => {
  const [city, setCity] = useState<string>("");
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [error, setError] = useState<string>("");

  const fetchWeather = async () => {
    if (!city) {
      setError("Vui lòng nhập tên thành phố");
      return;
    }
    setError("");
    setWeather(null);
    try {
      const response = await axios.get(`https://wttr.in/${city}?format=j1`);
      setWeather(response.data);
    } catch (err) {
      setError("Không tìm thấy thông tin thời tiết cho thành phố này.");
    }
  };

  return (
    <div>
      <h2>Ứng dụng thời tiết</h2>
      <input
        type="text"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        placeholder="Nhập tên thành phố"
      />
      <button onClick={fetchWeather}>Lấy thông tin</button>

      {error && <p style={{ color: "red" }}>{error}</p>}

      {weather && (
        <div>
          <h3>Thời tiết tại {city}:</h3>
          <p>Nhiệt độ: {weather.current_condition[0].temp_C}°C</p>
          <p>Tình trạng: {weather.current_condition[0].weatherDesc[0].value}</p>
        </div>
      )}
    </div>
  );
};

export default Bai1_Weather;
