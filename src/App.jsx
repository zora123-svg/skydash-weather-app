import { useEffect, useState } from 'react'
import WeatherCard from './Components/WeatherCard'
import { CITIES, getCondition } from './cities'
import './App.css'

function App() {
  const [list, setList] = useState(null)
  const [searchInput, setSearchInput] = useState('')
  const [regionFilter, setRegionFilter] = useState('All')

  useEffect(() => {
    const fetchAllWeatherData = async () => {
      const latitudes = CITIES.map(city => city.lat).join(',')
      const longitudes = CITIES.map(city => city.lon).join(',')

      const response = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitudes}&longitude=${longitudes}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,weather_code&temperature_unit=fahrenheit&wind_speed_unit=mph&timezone=auto`
      )
      const data = await response.json()

      const merged = CITIES.map((city, index) => {
        const current = data[index].current
        return {
          ...city,
          temp: current.temperature_2m,
          humidity: current.relative_humidity_2m,
          windSpeed: current.wind_speed_10m,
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

  const searchItems = searchValue => {
    setSearchInput(searchValue)
  }

  const visibleList = list
    ?.filter(city =>
      searchInput === '' ||
      city.name.toLowerCase().includes(searchInput.toLowerCase()) ||
      city.state.toLowerCase().includes(searchInput.toLowerCase())
    )
    .filter(city => regionFilter === 'All' || city.region === regionFilter)

  const averageTemp = list
    ? Math.round(list.reduce((sum, city) => sum + city.temp, 0) / list.length)
    : null

  const hottestCity = list
    ? list.reduce((hottest, city) => (city.temp > hottest.temp ? city : hottest), list[0])
    : null

  const mostCommon = list
    ? (() => {
        const counts = {}
        list.forEach(city => {
          const label = getCondition(city.weatherCode).label
          counts[label] = (counts[label] || 0) + 1
        })
        const [label] = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]
        const icon = getCondition(list.find(c => getCondition(c.weatherCode).label === label).weatherCode).icon
        return { label, icon }
      })()
    : null

  const regions = ['All', ...new Set(CITIES.map(city => city.region))]

  return (
    <div className="app-shell">
      <div className="starfield" />

      <nav className="sidebar">
        <div className="sidebar-logo">
          <span className="logo-orb" />
          <span>SkyDash</span>
        </div>
        <ul className="sidebar-nav">
          <li className="active"><span>🏠</span> Dashboard</li>
          <li><span>🔍</span> Search</li>
          <li><span>ℹ️</span> About</li>
        </ul>
      </nav>

      <main className="content">
        <div className="stats">
          <div className="stat-card">
            <p className="stat-value">{averageTemp !== null ? `${averageTemp}°F` : '—'}</p>
            <p className="stat-label">Average Temp</p>
          </div>
          <div className="stat-card">
            <p className="stat-value">{hottestCity ? `${hottestCity.name}` : '—'}</p>
            <p className="stat-label">
              {hottestCity ? `Hottest City · ${Math.round(hottestCity.temp)}°F` : 'Hottest City'}
            </p>
          </div>
          <div className="stat-card">
            <p className="stat-value">{mostCommon ? mostCommon.icon : '—'}</p>
            <p className="stat-label">
              {mostCommon ? `Most Common · ${mostCommon.label}` : 'Most Common Condition'}
            </p>
          </div>
        </div>

        <div className="controls">
          <input
            type="text"
            placeholder="Enter city or state..."
            onChange={inputEvent => searchItems(inputEvent.target.value)}
          />
          <label className="region-label">
            Region:
            <select value={regionFilter} onChange={event => setRegionFilter(event.target.value)}>
              {regions.map(region => (
                <option key={region} value={region}>{region}</option>
              ))}
            </select>
          </label>
        </div>

        <div className="table-header">
          <span>City</span>
          <span>Condition</span>
          <span>Temp</span>
          <span>Humidity</span>
          <span>Wind</span>
        </div>

        <ul className="weather-list">
          {visibleList?.map(city => (
            <WeatherCard
              key={city.id}
              name={city.name}
              state={city.state}
              region={city.region}
              temp={city.temp}
              humidity={city.humidity}
              windSpeed={city.windSpeed}
              weatherCode={city.weatherCode}
            />
          ))}
        </ul>
      </main>
    </div>
  )
}

export default App
