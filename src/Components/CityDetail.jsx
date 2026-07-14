import { useParams, Link } from 'react-router-dom'
import { getCondition, getWindDirection } from '../cities'

function CityDetail({ list }) {
  const { id } = useParams()

  if (!list) {
    return (
      <main className="content detail-content">
        <p className="loading-text">Loading city details...</p>
      </main>
    )
  }

  const city = list.find(item => item.id === id)

  if (!city) {
    return (
      <main className="content detail-content">
        <Link to="/" className="back-link">← Back to Dashboard</Link>
        <p className="loading-text">City not found.</p>
      </main>
    )
  }

  const condition = getCondition(city.weatherCode)

  return (
    <main className="content detail-content">
      <Link to="/" className="back-link">← Back to Dashboard</Link>

      <div className="detail-hero">
        <span className="detail-icon">{condition.icon}</span>
        <div>
          <h1>{city.name}, {city.state}</h1>
          <p className="detail-subtitle">{city.region} Region · {condition.label}</p>
        </div>
        <div className="detail-temp">{Math.round(city.temp)}°F</div>
      </div>

      <div className="detail-grid">
        <div className="detail-card">
          <p className="detail-label">Feels Like</p>
          <p className="detail-value">{Math.round(city.feelsLike)}°F</p>
        </div>
        <div className="detail-card">
          <p className="detail-label">Humidity</p>
          <p className="detail-value">{city.humidity}%</p>
        </div>
        <div className="detail-card">
          <p className="detail-label">Wind</p>
          <p className="detail-value">{Math.round(city.windSpeed)} mph {getWindDirection(city.windDirection)}</p>
        </div>
        <div className="detail-card">
          <p className="detail-label">Cloud Cover</p>
          <p className="detail-value">{city.cloudCover}%</p>
        </div>
        <div className="detail-card">
          <p className="detail-label">Pressure</p>
          <p className="detail-value">{Math.round(city.pressure)} hPa</p>
        </div>
        <div className="detail-card">
          <p className="detail-label">Precipitation</p>
          <p className="detail-value">{city.precipitation} in</p>
        </div>
      </div>

      <div className="detail-card coords-card">
        <p className="detail-label">Coordinates</p>
        <p className="detail-value">{city.lat.toFixed(4)}, {city.lon.toFixed(4)}</p>
      </div>
    </main>
  )
}

export default CityDetail
