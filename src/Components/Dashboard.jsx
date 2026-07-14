import { useState } from 'react'
import {
  BarChart, Bar, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend,
} from 'recharts'
import WeatherCard from './WeatherCard'
import { CITIES, getCondition } from '../cities'

const PIE_COLORS = ['#6f9dff', '#b98bff', '#ff6fc7', '#ffd36f', '#6fffb0', '#6fe4ff', '#ff8f6f', '#c2c2c2']

function Dashboard({ list }) {
  const [searchInput, setSearchInput] = useState('')
  const [regionFilter, setRegionFilter] = useState('All')
  const [tempChartType, setTempChartType] = useState('bar')
  const [showCharts, setShowCharts] = useState(true)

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

  const coldestCity = list
    ? list.reduce((coldest, city) => (city.temp < coldest.temp ? city : coldest), list[0])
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

  const tempByCityData = list
    ? [...list].sort((a, b) => b.temp - a.temp).map(city => ({ name: city.name, temp: Math.round(city.temp) }))
    : []

  const conditionData = list
    ? Object.entries(
        list.reduce((counts, city) => {
          const label = getCondition(city.weatherCode).label
          counts[label] = (counts[label] || 0) + 1
          return counts
        }, {})
      ).map(([name, value]) => ({ name, value }))
    : []

  return (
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

      <div className="charts-toolbar">
        <button type="button" className="toggle-btn" onClick={() => setShowCharts(prev => !prev)}>
          {showCharts ? 'Hide Charts' : 'Show Charts'}
        </button>
      </div>

      {showCharts && (
        <>
          <div className="charts">
            <div className="chart-card">
              <div className="chart-card-header">
                <h3>Temperature by City</h3>
                <div className="chart-type-toggle">
                  <button
                    type="button"
                    className={tempChartType === 'bar' ? 'active' : ''}
                    onClick={() => setTempChartType('bar')}
                  >
                    Bar
                  </button>
                  <button
                    type="button"
                    className={tempChartType === 'line' ? 'active' : ''}
                    onClick={() => setTempChartType('line')}
                  >
                    Line
                  </button>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={320}>
                {tempChartType === 'bar' ? (
                  <BarChart data={tempByCityData} margin={{ top: 8, right: 8, left: -16, bottom: 80 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="name" angle={-90} textAnchor="end" interval={0} height={90} tick={{ fill: '#fff', fontSize: 10 }} />
                    <YAxis tick={{ fill: '#fff', fontSize: 11 }} unit="°F" />
                    <Tooltip contentStyle={{ background: '#16123a', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8 }} />
                    <Bar dataKey="temp" fill="#6f9dff" radius={[6, 6, 0, 0]} />
                  </BarChart>
                ) : (
                  <LineChart data={tempByCityData} margin={{ top: 8, right: 8, left: -16, bottom: 80 }}>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.1)" />
                    <XAxis dataKey="name" angle={-90} textAnchor="end" interval={0} height={90} tick={{ fill: '#fff', fontSize: 10 }} />
                    <YAxis tick={{ fill: '#fff', fontSize: 11 }} unit="°F" />
                    <Tooltip contentStyle={{ background: '#16123a', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8 }} />
                    <Line type="monotone" dataKey="temp" stroke="#b98bff" strokeWidth={2} dot={{ r: 3 }} />
                  </LineChart>
                )}
              </ResponsiveContainer>
            </div>

            <div className="chart-card">
              <h3>Condition Breakdown</h3>
              <ResponsiveContainer width="100%" height={260}>
                <PieChart>
                  <Pie data={conditionData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label>
                    {conditionData.map((entry, index) => (
                      <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                    ))}
                  </Pie>
                  <Legend wrapperStyle={{ fontSize: 12, color: '#fff' }} />
                  <Tooltip contentStyle={{ background: '#16123a', border: '1px solid rgba(255,255,255,0.2)', borderRadius: 8 }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          {list && (
            <p className="chart-annotation">
              💡 <strong>{hottestCity.name}</strong> is currently the warmest tracked city at {Math.round(hottestCity.temp)}°F,
              while <strong>{coldestCity.name}</strong> is the coolest at {Math.round(coldestCity.temp)}°F — a spread of{' '}
              {Math.round(hottestCity.temp - coldestCity.temp)}°F across the map. Try the Region filter below to see how
              temperature and conditions shift from coast to coast.
            </p>
          )}
        </>
      )}

      <div className="controls">
        <input
          type="text"
          placeholder="Enter city or state..."
          onChange={inputEvent => setSearchInput(inputEvent.target.value)}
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
            id={city.id}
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
  )
}

export default Dashboard
