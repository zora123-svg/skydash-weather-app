import { NavLink } from 'react-router-dom'

function Sidebar() {
  return (
    <nav className="sidebar">
      <div className="sidebar-logo">
        <span className="logo-orb" />
        <span>SkyDash</span>
      </div>
      <ul className="sidebar-nav">
        <li>
          <NavLink to="/" end className={({ isActive }) => (isActive ? 'active' : '')}>
            <span>🏠</span> Dashboard
          </NavLink>
        </li>
        <li className="disabled"><span>🔍</span> Search</li>
        <li className="disabled"><span>ℹ️</span> About</li>
      </ul>
    </nav>
  )
}

export default Sidebar
