import InfoBox from "./InfoBox";
import SearchBox from "./SearchBox";
import { useState } from "react";
export default function WeatherApp() {
  let [weatherInfo, setWeatherInfo] = useState({
    city: "Delhi",
    feelslike: 24.84,
    temp: 25.09,
    tempMin: 25.05,
    tempMax: 25.05,
    humidity: 48,
    weather: "haze",
  });

  let updateInfo = (newInfo) => {
    setWeatherInfo(newInfo);
  };

  return (
    <div>
      <h2 style={{ textAlign: "center" }}>Weather search App</h2>
      <SearchBox updateInfo={updateInfo} />
      <br></br>
      <br></br>
      <InfoBox info={weatherInfo} />
    </div>
  );
}
