import { getCondition } from '../cities'

function WeatherCard({ name, state, region, temp, humidity, windSpeed, weatherCode }) {
  const condition = getCondition(weatherCode)

  return (
    <li className="weather-row">
      <span className="col-city">
        {name}, {state} <span className="tab">{region}</span>
      </span>
      <span className="col-condition">
        <span className="icons">{condition.icon}</span> {condition.label}
      </span>
      <span className="col-temp">{Math.round(temp)}°F</span>
      <span className="col-humidity">{humidity}%</span>
      <span className="col-wind">{Math.round(windSpeed)} mph</span>
    </li>
  )
}

export default WeatherCard
