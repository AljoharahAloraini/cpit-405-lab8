import { NavLink } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="nav">
      <NavLink to="/" className="link">Home</NavLink>
      <NavLink to="/about" className="link">About us</NavLink>
    </nav>
  )
}
