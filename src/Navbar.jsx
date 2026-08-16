import { NavLink } from 'react-router-dom'
import { useCart } from './CartContext'

function Navbar() {
  const { cartCount } = useCart()

  return (
    <nav className="navbar">
      <div className="navbar-logo">MyShop</div>
      <div className="navbar-links">
        <NavLink to="/" className={({ isActive }) => (isActive ? 'active-link' : '')}>
          Home
        </NavLink>
        <NavLink to="/products" className={({ isActive }) => (isActive ? 'active-link' : '')}>
          Products
        </NavLink>
        <NavLink to="/cart" className={({ isActive }) => (isActive ? 'active-link' : '')}>
          Cart ({cartCount})
        </NavLink>
        <NavLink to="/checkout" className={({ isActive }) => (isActive ? 'active-link' : '')}>
          Checkout
        </NavLink>
      </div>
    </nav>
  )
}

export default Navbar