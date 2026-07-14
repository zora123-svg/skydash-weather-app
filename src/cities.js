// Fixed list of US cities the dashboard tracks. Open-Meteo's forecast endpoint
// accepts comma-separated lat/lon lists and returns one result per city in
// the same order, so this array is zipped with the API response in App.jsx.
export const CITIES = [
  { id: 'raleigh', name: 'Raleigh', state: 'NC', region: 'South', lat: 35.7796, lon: -78.6382 },
  { id: 'new-york', name: 'New York', state: 'NY', region: 'Northeast', lat: 40.7128, lon: -74.0060 },
  { id: 'boston', name: 'Boston', state: 'MA', region: 'Northeast', lat: 42.3601, lon: -71.0589 },
  { id: 'philadelphia', name: 'Philadelphia', state: 'PA', region: 'Northeast', lat: 39.9526, lon: -75.1652 },
  { id: 'pittsburgh', name: 'Pittsburgh', state: 'PA', region: 'Northeast', lat: 40.4406, lon: -79.9959 },
  { id: 'chicago', name: 'Chicago', state: 'IL', region: 'Midwest', lat: 41.8781, lon: -87.6298 },
  { id: 'detroit', name: 'Detroit', state: 'MI', region: 'Midwest', lat: 42.3314, lon: -83.0458 },
  { id: 'minneapolis', name: 'Minneapolis', state: 'MN', region: 'Midwest', lat: 44.9778, lon: -93.2650 },
  { id: 'kansas-city', name: 'Kansas City', state: 'MO', region: 'Midwest', lat: 39.0997, lon: -94.5786 },
  { id: 'columbus', name: 'Columbus', state: 'OH', region: 'Midwest', lat: 39.9612, lon: -82.9988 },
  { id: 'atlanta', name: 'Atlanta', state: 'GA', region: 'South', lat: 33.7490, lon: -84.3880 },
  { id: 'miami', name: 'Miami', state: 'FL', region: 'South', lat: 25.7617, lon: -80.1918 },
  { id: 'houston', name: 'Houston', state: 'TX', region: 'South', lat: 29.7604, lon: -95.3698 },
  { id: 'dallas', name: 'Dallas', state: 'TX', region: 'South', lat: 32.7767, lon: -96.7970 },
  { id: 'new-orleans', name: 'New Orleans', state: 'LA', region: 'South', lat: 29.9511, lon: -90.0715 },
  { id: 'nashville', name: 'Nashville', state: 'TN', region: 'South', lat: 36.1627, lon: -86.7816 },
  { id: 'denver', name: 'Denver', state: 'CO', region: 'West', lat: 39.7392, lon: -104.9903 },
  { id: 'phoenix', name: 'Phoenix', state: 'AZ', region: 'West', lat: 33.4484, lon: -112.0740 },
  { id: 'las-vegas', name: 'Las Vegas', state: 'NV', region: 'West', lat: 36.1699, lon: -115.1398 },
  { id: 'los-angeles', name: 'Los Angeles', state: 'CA', region: 'West', lat: 34.0522, lon: -118.2437 },
  { id: 'san-francisco', name: 'San Francisco', state: 'CA', region: 'West', lat: 37.7749, lon: -122.4194 },
  { id: 'seattle', name: 'Seattle', state: 'WA', region: 'West', lat: 47.6062, lon: -122.3321 },
  { id: 'portland', name: 'Portland', state: 'OR', region: 'West', lat: 45.5152, lon: -122.6784 },
  { id: 'anchorage', name: 'Anchorage', state: 'AK', region: 'West', lat: 61.2181, lon: -149.9003 },
  { id: 'honolulu', name: 'Honolulu', state: 'HI', region: 'West', lat: 21.3069, lon: -157.8583 },
]

// Open-Meteo WMO weather codes collapsed into human-readable conditions.
export const WEATHER_CODES = {
  0: { label: 'Clear', icon: '☀️' },
  1: { label: 'Mostly Clear', icon: '🌤️' },
  2: { label: 'Partly Cloudy', icon: '⛅' },
  3: { label: 'Overcast', icon: '☁️' },
  45: { label: 'Fog', icon: '🌫️' },
  48: { label: 'Fog', icon: '🌫️' },
  51: { label: 'Drizzle', icon: '🌦️' },
  53: { label: 'Drizzle', icon: '🌦️' },
  55: { label: 'Drizzle', icon: '🌦️' },
  61: { label: 'Rain', icon: '🌧️' },
  63: { label: 'Rain', icon: '🌧️' },
  65: { label: 'Rain', icon: '🌧️' },
  71: { label: 'Snow', icon: '❄️' },
  73: { label: 'Snow', icon: '❄️' },
  75: { label: 'Snow', icon: '❄️' },
  80: { label: 'Showers', icon: '🌦️' },
  81: { label: 'Showers', icon: '🌦️' },
  82: { label: 'Showers', icon: '🌦️' },
  95: { label: 'Thunderstorm', icon: '⛈️' },
  96: { label: 'Thunderstorm', icon: '⛈️' },
  99: { label: 'Thunderstorm', icon: '⛈️' },
}

export const getCondition = (code) => WEATHER_CODES[code] ?? { label: 'Unknown', icon: '❓' }

// Converts a compass degree reading into a short cardinal direction label.
export const getWindDirection = (degrees) => {
  const directions = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']
  return directions[Math.round(degrees / 45) % 8]
}
