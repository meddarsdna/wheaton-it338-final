import { NavLink } from 'react-router-dom'
import styles from './NavBar.module.css'

const links = [
  { to: '/black-holes', label: 'Black Holes' },
  { to: '/galaxies', label: 'Galaxies' },
  { to: '/life-cycles', label: 'Life Cycles' },
  { to: '/solar-system', label: 'Solar System' },
  { to: '/space-exploration', label: 'Space Exploration' },
  { to: '/stargazing', label: 'Stargazing' },
]

export default function NavBar() {
  return (
    <nav className={styles.nav}>
      <NavLink to="/" className={styles.logo}>
        Space Guide
      </NavLink>
      <ul className={styles.links}>
        {links.map(({ to, label }) => (
          <li key={to}>
            <NavLink
              to={to}
              className={({ isActive }) =>
                isActive ? `${styles.link} ${styles.active}` : styles.link
              }
            >
              {label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
