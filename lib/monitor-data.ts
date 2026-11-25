export type MonitorStatus = "Good" | "Moderate" | "Unhealthy";

export type RegionalMonitor = {
  slug: string;
  region: string;
  aqi: number;
  status: MonitorStatus;
  lastUpdated: string;
  address: string;
  coordinates: { latitude: number; longitude: number };
  readings: {
    pm25: number;
    pm10: number;
    no2: number;
    o3: number;
    co: number;
    temperature: number;
    humidity: number;
    wind: number;
  };
  trend: { time: string; aqi: number }[];
  outlook: string;
  recommendation: string;
};

export const regionalMonitors: RegionalMonitor[] = [
  {
    slug: "rama-street",
    region: "Rama Street",
    aqi: 72,
    status: "Moderate",
    lastUpdated: "2 minutes ago",
    address: "Rama Street, Dwaraka Nagar, Visakhapatnam",
    coordinates: { latitude: 17.7284, longitude: 83.3034 },
    readings: {
      pm25: 24,
      pm10: 48,
      no2: 18,
      o3: 42,
      co: 0.6,
      temperature: 29,
      humidity: 70,
      wind: 12,
    },
    trend: [
      { time: "00:00", aqi: 62 },
      { time: "04:00", aqi: 58 },
      { time: "08:00", aqi: 66 },
      { time: "12:00", aqi: 74 },
      { time: "16:00", aqi: 81 },
      { time: "20:00", aqi: 72 },
    ],
    outlook: "Air quality is expected to remain moderate through the evening, with a gradual improvement after coastal winds pick up.",
    recommendation: "Most people can continue normal outdoor activity. Sensitive groups may prefer shorter periods near busy roads.",
  },
  {
    slug: "beach-road",
    region: "Beach Road",
    aqi: 89,
    status: "Moderate",
    lastUpdated: "1 minute ago",
    address: "Beach Road, Pandurangapuram, Visakhapatnam",
    coordinates: { latitude: 17.7126, longitude: 83.3192 },
    readings: {
      pm25: 31,
      pm10: 59,
      no2: 20,
      o3: 51,
      co: 0.7,
      temperature: 28,
      humidity: 76,
      wind: 16,
    },
    trend: [
      { time: "00:00", aqi: 73 },
      { time: "04:00", aqi: 70 },
      { time: "08:00", aqi: 78 },
      { time: "12:00", aqi: 86 },
      { time: "16:00", aqi: 94 },
      { time: "20:00", aqi: 89 },
    ],
    outlook: "Moderate conditions are forecast. Marine winds are helping disperse pollution along the coast.",
    recommendation: "Outdoor activity is generally fine. If you are sensitive to pollution, take breaks during strenuous exercise.",
  },
  {
    slug: "gajuwaka",
    region: "Gajuwaka",
    aqi: 121,
    status: "Unhealthy",
    lastUpdated: "3 minutes ago",
    address: "Gajuwaka Junction, Visakhapatnam",
    coordinates: { latitude: 17.6868, longitude: 83.2081 },
    readings: {
      pm25: 53,
      pm10: 91,
      no2: 34,
      o3: 47,
      co: 1.1,
      temperature: 31,
      humidity: 64,
      wind: 8,
    },
    trend: [
      { time: "00:00", aqi: 102 },
      { time: "04:00", aqi: 96 },
      { time: "08:00", aqi: 108 },
      { time: "12:00", aqi: 118 },
      { time: "16:00", aqi: 129 },
      { time: "20:00", aqi: 121 },
    ],
    outlook: "Pollution may remain elevated around traffic and industrial corridors through the afternoon. Conditions could ease later tonight.",
    recommendation: "People with asthma, children, and older adults should reduce prolonged or strenuous outdoor activity.",
  },
  {
    slug: "mvp-colony",
    region: "MVP Colony",
    aqi: 68,
    status: "Good",
    lastUpdated: "Just now",
    address: "MVP Colony Sector 1, Visakhapatnam",
    coordinates: { latitude: 17.7432, longitude: 83.3362 },
    readings: {
      pm25: 19,
      pm10: 38,
      no2: 14,
      o3: 39,
      co: 0.5,
      temperature: 28,
      humidity: 73,
      wind: 15,
    },
    trend: [
      { time: "00:00", aqi: 56 },
      { time: "04:00", aqi: 52 },
      { time: "08:00", aqi: 59 },
      { time: "12:00", aqi: 66 },
      { time: "16:00", aqi: 71 },
      { time: "20:00", aqi: 68 },
    ],
    outlook: "Air quality is good and should stay comfortable as the evening sea breeze strengthens.",
    recommendation: "Enjoy outdoor activities. Keep an eye on local updates if you are unusually sensitive to air pollution.",
  },
];

export function getRegionalMonitor(slug: string) {
  return regionalMonitors.find((monitor) => monitor.slug === slug);
}
