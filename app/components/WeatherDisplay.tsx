'use client';

interface WeatherData {
  current: {
    time: string;
    temperature_2m: number;
    relative_humidity_2m: number;
    apparent_temperature: number;
    precipitation: number;
    weather_code: number;
    wind_speed_10m: number;
    wind_direction_10m: number;
  };
  daily: {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_sum: number[];
  };
  current_units: {
    temperature_2m: string;
    wind_speed_10m: string;
    precipitation: string;
  };
}

interface Props {
  data: WeatherData;
  cityName: string;
}

const getWeatherDescription = (code: number): { description: string; icon: string } => {
  const weatherCodes: { [key: number]: { description: string; icon: string } } = {
    0: { description: 'Clear sky', icon: '☀️' },
    1: { description: 'Mainly clear', icon: '🌤️' },
    2: { description: 'Partly cloudy', icon: '⛅' },
    3: { description: 'Overcast', icon: '☁️' },
    45: { description: 'Foggy', icon: '🌫️' },
    48: { description: 'Depositing rime fog', icon: '🌫️' },
    51: { description: 'Light drizzle', icon: '🌦️' },
    53: { description: 'Moderate drizzle', icon: '🌦️' },
    55: { description: 'Dense drizzle', icon: '🌧️' },
    61: { description: 'Slight rain', icon: '🌧️' },
    63: { description: 'Moderate rain', icon: '🌧️' },
    65: { description: 'Heavy rain', icon: '⛈️' },
    71: { description: 'Slight snow', icon: '🌨️' },
    73: { description: 'Moderate snow', icon: '🌨️' },
    75: { description: 'Heavy snow', icon: '❄️' },
    77: { description: 'Snow grains', icon: '❄️' },
    80: { description: 'Slight rain showers', icon: '🌦️' },
    81: { description: 'Moderate rain showers', icon: '⛈️' },
    82: { description: 'Violent rain showers', icon: '⛈️' },
    85: { description: 'Slight snow showers', icon: '🌨️' },
    86: { description: 'Heavy snow showers', icon: '❄️' },
    95: { description: 'Thunderstorm', icon: '⛈️' },
    96: { description: 'Thunderstorm with slight hail', icon: '⛈️' },
    99: { description: 'Thunderstorm with heavy hail', icon: '⛈️' },
  };

  return weatherCodes[code] || { description: 'Unknown', icon: '❓' };
};

const getWindDirection = (degrees: number): string => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  const index = Math.round(degrees / 45) % 8;
  return directions[index];
};

export default function WeatherDisplay({ data, cityName }: Props) {
  const current = data.current;
  const weather = getWeatherDescription(current.weather_code);
  const windDirection = getWindDirection(current.wind_direction_10m);

  const currentDate = new Date(current.time);
  const formattedDate = currentDate.toLocaleDateString('it-IT', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
  });
  const formattedTime = currentDate.toLocaleTimeString('it-IT', {
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="space-y-4">
      {/* City Header */}
      <div className="bg-white rounded-[10px] shadow-[0_0_6px_rgba(0,0,0,0.16),0_0_6px_rgba(0,0,0,0.23)] p-6">
        <h2 className="text-3xl font-bold text-[#1155a3]">{cityName}</h2>
        <p className="text-sm text-[#636363] mt-1">{formattedDate} - {formattedTime}</p>
      </div>

      {/* Current Weather Hero */}
      <div className="bg-white rounded-[10px] shadow-[0_0_6px_rgba(0,0,0,0.16),0_0_6px_rgba(0,0,0,0.23)] p-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Temperature Display */}
          <div className="flex items-center gap-6">
            <div className="text-8xl">{weather.icon}</div>
            <div>
              <div className="text-6xl font-bold text-[#1155a3]">
                {Math.round(current.temperature_2m)}°
              </div>
              <p className="text-xl text-[#636363] mt-2 font-medium">{weather.description}</p>
            </div>
          </div>

          {/* Weather Details Grid */}
          <div className="grid grid-cols-2 gap-6 w-full md:w-auto">
            <div className="text-center md:text-left">
              <p className="text-xs text-[#636363] uppercase tracking-wide mb-1">Percepita</p>
              <p className="text-2xl font-bold text-[#23398d]">
                {Math.round(current.apparent_temperature)}°
              </p>
            </div>
            <div className="text-center md:text-left">
              <p className="text-xs text-[#636363] uppercase tracking-wide mb-1">Umidità</p>
              <p className="text-2xl font-bold text-[#23398d]">
                {current.relative_humidity_2m}%
              </p>
            </div>
            <div className="text-center md:text-left">
              <p className="text-xs text-[#636363] uppercase tracking-wide mb-1">Vento</p>
              <p className="text-2xl font-bold text-[#23398d]">
                {Math.round(current.wind_speed_10m)} <span className="text-sm">km/h</span>
              </p>
              <p className="text-xs text-[#636363] mt-0.5">{windDirection}</p>
            </div>
            <div className="text-center md:text-left">
              <p className="text-xs text-[#636363] uppercase tracking-wide mb-1">Pioggia</p>
              <p className="text-2xl font-bold text-[#23398d]">
                {current.precipitation} <span className="text-sm">mm</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* 7-Day Forecast */}
      <div className="bg-white rounded-[10px] shadow-[0_0_6px_rgba(0,0,0,0.16),0_0_6px_rgba(0,0,0,0.23)] p-6">
        <h3 className="text-xl font-bold text-[#1155a3] mb-6">Previsioni 7 giorni</h3>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {data.daily.time.map((date, index) => {
            const dayWeather = getWeatherDescription(data.daily.weather_code[index]);
            const dayDate = new Date(date);
            const isToday = index === 0;
            const dayName = isToday ? 'Oggi' : dayDate.toLocaleDateString('it-IT', { weekday: 'short' });
            const dayMonth = dayDate.toLocaleDateString('it-IT', { day: 'numeric', month: 'short' });

            return (
              <div
                key={date}
                className="bg-[#f5f5f5] rounded-[10px] p-4 text-center hover:bg-[#e8e8e8] transition-colors"
              >
                <p className="font-bold text-[#1155a3] text-sm mb-1">{dayName}</p>
                <p className="text-xs text-[#636363] mb-3">{dayMonth}</p>
                <div className="text-5xl mb-3">{dayWeather.icon}</div>
                <div className="space-y-1">
                  <p className="text-xl font-bold text-[#ff3200]">
                    {Math.round(data.daily.temperature_2m_max[index])}°
                  </p>
                  <p className="text-sm text-[#636363]">
                    {Math.round(data.daily.temperature_2m_min[index])}°
                  </p>
                </div>
                {data.daily.precipitation_sum[index] > 0 && (
                  <div className="mt-2 text-[#1155a3] text-xs font-medium">
                    💧 {data.daily.precipitation_sum[index]}mm
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div className="text-center text-[#636363] text-xs py-4">
        <p>Dati forniti da Open-Meteo • Aggiornamento ogni 5 minuti</p>
      </div>
    </div>
  );
}
