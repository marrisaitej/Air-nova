export async function GET() {
  return Response.json({
    city: "Visakhapatnam, Andhra Pradesh",
    aqi: 78,
    status: "Moderate",
    pollutant: "PM2.5",
    metrics: {
      PM25: "34 μg/m³",
      PM10: "62 μg/m³",
      NO2: "21 ppb",
      O3: "48 ppb",
      CO: "0.7 ppm",
      temperature: "29°C",
      humidity: "72%",
      wind: "14 km/h",
    },
    trend: [
      { hour: "00h", aqi: 64 },
      { hour: "04h", aqi: 60 },
      { hour: "08h", aqi: 58 },
      { hour: "12h", aqi: 74 },
      { hour: "16h", aqi: 82 },
      { hour: "20h", aqi: 79 },
      { hour: "24h", aqi: 78 },
    ],
    alerts: [
      { title: "Cardio load", severity: "Low", detail: "Air is safe for moderate exercise." },
      { title: "Sensitive groups", severity: "Watch", detail: "Children should limit long outdoor activity." },
    ],
  });
}
