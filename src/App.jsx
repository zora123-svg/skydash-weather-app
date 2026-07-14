import { useEffect, useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Sidebar from './Components/Sidebar'
import Dashboard from './Components/Dashboard'
import CityDetail from './Components/CityDetail'
import { CITIES } from './cities'
import './App.css'

function App() {
  const [list, setList] = useState(null)

  useEffect(() => {
    const fetchAllWeatherData = async () => {
      const latitudes = CITIES.map(city => city.lat).join(',')
      const longitudes = CITIES.map(city => city.lon).join(',')

      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitudes}&longitude=${longitudes}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,wind_direction_10m,apparent_temperature,surface_pressure,cloud_cover,precipitation,weather_code&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto`
      )
      const data = await response.json()

      const merged = CITIES.map((city, index) => {
        const current = data[index].current
        return {
          ...city,
          temp: current.temperature_2m,
          humidity: current.relative_humidity_2m,
          windSpeed: current.wind_speed_10m,
          windDirection: current.wind_direction_10m,
          feelsLike: current.apparent_temperature,
          pressure: current.surface_pressure,
          cloudCover: current.cloud_cover,
          precipitation: current.precipitation,
          weatherCode: current.weather_code,
        }
      })

      setList(merged)
    }
    fetchAllWeatherData().catch(console.error)

    const intervalId = setInterval(() => {
      fetchAllWeatherData().catch(console.error)
    }, 10 * 60 * 1000)

    return () => clearInterval(intervalId)
  }, [])

  return (
    <div className="app-shell">
      <div className="starfield" />
      <Sidebar />
      <Routes>
        <Route path="/" element={<Dashboard list={list} />} />
        <Route path="/city/:id" element={<CityDetail list={list} />} />
      </Routes>
    </div>
  )
}

export default App
