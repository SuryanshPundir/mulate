import { useEffect } from "react";
import { useState } from "react";
import clear_icon from '../assets/clearsun.svg'
import few_clouds_icon from '../assets/dcloudsun.svg';
import scattered_clouds_icon from '../assets/lcloud.svg';
import broken_clouds_icon from '../assets/bothcloud.svg';
import night_cloud from '../assets/cloudnight.svg';
import shower_rain_icon from '../assets/rain.svg';
import rain_icon from '../assets/raincloudsun.svg';
import thunderstorm_icon from '../assets/thunderrain.svg';
import snow_icon from '../assets/snow.svg';
function Weather() {
  const [weatherData, setWeatherData] = useState(false);
  const allIcons = {
    '01d': clear_icon,
    '01n': night_cloud,
    '02d': few_clouds_icon,
    '02n': night_cloud,
    '03d': scattered_clouds_icon,
    '03n': scattered_clouds_icon,
    '04d': broken_clouds_icon,
    '04n': broken_clouds_icon,
    '09d': shower_rain_icon,
    '09n': shower_rain_icon,
    '10d': rain_icon,
    '10n': shower_rain_icon,
    '11d': thunderstorm_icon,
    '11n': thunderstorm_icon,
    '13d': snow_icon,
    '13n': snow_icon,
  }
  const search = async (city) => {
    try {
      const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${import.meta.env.VITE_APP_ID}`

      const response = await fetch(url);
      const data = await response.json();
      console.log(data)
      const icon = allIcons[data.weather[0].icon] || clear_icon;
      setWeatherData({
        humidity: data.main.humidity,
        windSpeed: data.wind.speed,
        temperature: Math.floor(data.main.temp),
        location: data.name,
        icon: icon
      })
    }
    catch (err) {
      console.log(err)
    }
  }

  useEffect(() => {
    search('leh')
  }, [])

  //Design Element
  return (
    <div className="bg-[#def9ff] p-4 rounded-xl text-[#71bfcc] max-w-[320px] max-h-[300px]">
      <div className="flex items-center justify-center">
        <div className="relative">
          <input className="border pl-8 text-[#71bfcc] border-[#71bfcc] bg-none rounded-full focus:outline-none" type="text" placeholder="Search" />
          <img onClick={(e) => search(e.target.previousElementSibling.value)} className="absolute right-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-[white]" src="src/assets/icons8-search.svg" alt="Search Icon" />
        </div>
      </div>
      <div className="flex flex-col items-center p-4">
        <img className="h-18 mx-auto" src={weatherData.icon} alt="" />
        <p className="text-2xl"><b>{weatherData.temperature}°C</b></p>
        <p>{weatherData.location}</p>
        <div className="flex gap-8 p-0 mt-6 text-sm">
          <div className="flex gap-2">
            <img className="h-8" src="src/assets/icons8-humidity-50.png" alt="" />
            <div>
              <p><b>{weatherData.humidity}%</b></p>
              <p>Humidity</p>
            </div>
          </div>
          <div className="flex gap-2">
            <img className="h-8" src="src/assets/icons8-wind-50.png" alt="" />
            <div>
              <p><b>{weatherData.windSpeed}</b></p>
              <p>Wind speed</p>
            </div>
          </div>
        </div>

      </div>
    </div>
  )
}

export default Weather;
