import { NavLink } from 'react-router-dom'
import { navigation } from '../../constants/navigation.js'
import { ROUTES } from '../../app/routes/routePaths.js'

function BottomNav() {
  return (
    <nav className="bottom-nav">
      {navigation.map((item) => (
        <NavLink
          key={item.id}
          to={ROUTES[item.id.toUpperCase()]}
          className={({ isActive }) =>
            `nav-item ${isActive ? 'active' : ''}`
          }
        >
          <span>{item.icon}</span>
          {item.label}
        </NavLink>
      ))}
    </nav>
  )
}

export default BottomNav