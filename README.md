# Milan Weather Monitor

A real-time weather monitoring application for Milan, Italy built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Real-time Weather Data**: Current weather conditions including temperature, humidity, wind speed, and precipitation
- **7-Day Forecast**: Detailed daily forecast with temperature ranges and weather conditions
- **Auto-refresh**: Weather data updates every 5 minutes automatically
- **Responsive Design**: Beautiful UI that works on desktop, tablet, and mobile devices
- **Italian Locale**: Date and time displayed in Italian format

## Tech Stack

- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first CSS framework
- **Open-Meteo API** - Free weather API (no API key required)

## Getting Started

### Prerequisites

- Node.js 18.17 or later
- npm or yarn package manager

### Installation

1. Navigate to the project directory:
```bash
cd ~/Project/meteo
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open your browser and visit [http://localhost:3000](http://localhost:3000)

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the production application
- `npm start` - Start the production server
- `npm run lint` - Run ESLint for code quality checks

## Weather Data

This application uses the [Open-Meteo API](https://open-meteo.com/), which provides:
- Free weather data without requiring an API key
- High-quality weather forecasts
- European Centre for Medium-Range Weather Forecasts (ECMWF) data
- Updates every 5 minutes

## Project Structure

```
meteo/
├── app/
│   ├── components/
│   │   └── WeatherDisplay.tsx    # Main weather display component
│   ├── globals.css                # Global styles with Tailwind directives
│   ├── layout.tsx                 # Root layout
│   └── page.tsx                   # Home page with API integration
├── tailwind.config.ts             # Tailwind CSS configuration
├── tsconfig.json                  # TypeScript configuration
├── next.config.ts                 # Next.js configuration
└── package.json                   # Project dependencies
```

## Customization

To monitor a different city, edit the coordinates in `app/page.tsx`:

```typescript
const CITY_LAT = 45.4642;  // Replace with your city's latitude
const CITY_LON = 9.1900;   // Replace with your city's longitude
```

## License

ISC
