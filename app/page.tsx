'use client';

import { useState, useEffect } from 'react';
import WeatherDisplay from "./components/WeatherDisplay";

// City coordinates
const CITIES = {
  Milan: { lat: 45.4642, lon: 9.1900 },
  Rome: { lat: 41.9028, lon: 12.4964 }
};

type CityName = keyof typeof CITIES;

async function getWeatherData(lat: number, lon: number) {
  const url = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,wind_direction_10m&hourly=temperature_2m,precipitation_probability,weather_code&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=Europe/Rome`;

  const res = await fetch(url, {
    cache: 'no-store'
  });

  if (!res.ok) {
    throw new Error('Failed to fetch weather data');
  }

  return res.json();
}

export default function Home() {
  const [selectedCity, setSelectedCity] = useState<CityName>('Milan');
  const [weatherData, setWeatherData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWeather = async () => {
      setLoading(true);
      try {
        const city = CITIES[selectedCity];
        const data = await getWeatherData(city.lat, city.lon);
        setWeatherData(data);
      } catch (error) {
        console.error('Error fetching weather:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchWeather();

    // Refresh every 5 minutes
    const interval = setInterval(fetchWeather, 300000);
    return () => clearInterval(interval);
  }, [selectedCity]);

  return (
    <main className="min-h-screen bg-[#f5f5f5]">
      {/* Header with Blue Gradient */}
      <div className="bg-gradient-to-b from-[#1155a3] to-[#23398d] shadow-lg">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-[70px]">
            <div>
              <h1 className="text-2xl font-bold text-white">METEO</h1>
              <p className="text-xs text-white/90 mt-0.5">Previsioni del tempo in Italia</p>
            </div>

            {/* City Selector */}
            <div className="flex gap-3">
              {(Object.keys(CITIES) as CityName[]).map((city) => (
                <button
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  className={`
                    px-6 py-2 rounded-lg text-sm font-semibold transition-all duration-200
                    ${selectedCity === city
                      ? 'bg-[#ff3200] text-white shadow-lg'
                      : 'bg-white/20 text-white hover:bg-white/30'
                    }
                  `}
                >
                  {city}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {loading ? (
          <div className="flex items-center justify-center py-32">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-4 border-gray-200 border-t-[#1155a3]"></div>
              <p className="text-[#636363] mt-4 font-medium">Caricamento dati meteo...</p>
            </div>
          </div>
        ) : weatherData ? (
          <div className="animate-fade-in">
            <WeatherDisplay data={weatherData} cityName={selectedCity} />
          </div>
        ) : null}
      </div>
    </main>
  );
}
